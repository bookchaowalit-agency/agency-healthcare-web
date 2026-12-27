import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const sentry = vi.hoisted(() => ({ init: vi.fn(), captureException: vi.fn() }));
vi.mock('@sentry/nextjs', () => sentry);

const DSN = 'https://public@example.ingest.sentry.io/1';
const late = () => import('@/lib/sentry-late');

describe('the error reporter that loads after the page', () => {
  let page: EventTarget;
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    page = new EventTarget();
    vi.stubGlobal('window', page);
    vi.stubGlobal('document', { readyState: 'loading' });
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  it('keeps what fails before it is loaded, then sends it once and in order', async () => {
    const { loadReporter, reportError } = await late();
    const [first, second, third] = [new Error('first'), new Error('second'), new Error('third')];
    reportError(first);
    reportError(second, false);
    expect(sentry.captureException).not.toHaveBeenCalled();
    await loadReporter(DSN);
    expect(sentry.init).toHaveBeenCalledWith(expect.objectContaining({ dsn: DSN, enabled: true, sendDefaultPii: false }));
    reportError(third);
    expect(sentry.captureException.mock.calls.map(([error, hint]) => [error, hint.mechanism.handled])).toEqual([[first, true], [second, false], [third, true]]);
  });

  it('listens for errors nobody caught until Sentry does it itself', async () => {
    const { startReporting } = await late();
    const add = vi.spyOn(page, 'addEventListener'), remove = vi.spyOn(page, 'removeEventListener');
    startReporting(DSN);
    expect(add.mock.calls.map(([type]) => type)).toEqual(expect.arrayContaining(['error', 'unhandledrejection']));
    const lost = new Error('lost');
    page.dispatchEvent(Object.assign(new Event('error'), { error: lost }));
    // The first error does not wait for the page to be idle.
    await vi.waitFor(() => expect(sentry.captureException).toHaveBeenCalledWith(lost, { mechanism: { handled: false, type: 'early' } }));
    expect(sentry.init).toHaveBeenCalledTimes(1);
    expect(remove.mock.calls.map(([type]) => type)).toEqual(expect.arrayContaining(['error', 'unhandledrejection']));
  });

  it('tries again when the connection is back', async () => {
    sentry.init.mockImplementationOnce(() => { throw new Error('offline'); });
    const { reportError, startReporting } = await late();
    const add = vi.spyOn(page, 'addEventListener');
    startReporting(DSN);
    const kept = new Error('kept');
    reportError(kept);
    await vi.waitFor(() => expect(add.mock.calls.map(([type]) => type)).toContain('online'));
    expect(sentry.captureException).not.toHaveBeenCalled();
    page.dispatchEvent(new Event('online'));
    await vi.waitFor(() => expect(sentry.captureException).toHaveBeenCalledTimes(1));
  });

  it('does nothing without an address to send to, and keeps no more than 20', async () => {
    const { loadReporter, reportError, startReporting } = await late();
    const add = vi.spyOn(page, 'addEventListener');
    startReporting(undefined);
    expect(add).not.toHaveBeenCalled();
    for (let i = 0; i < 30; i++) reportError(i);
    await loadReporter(DSN);
    expect(sentry.captureException).toHaveBeenCalledTimes(20);
  });
});
