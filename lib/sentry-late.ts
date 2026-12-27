// The error reporter (Sentry) is about a third of a page's JavaScript, so it is loaded once the page is ready.
// What fails before that is kept here and sent then.

type Kept = { error: unknown; handled: boolean };

const MOST = 20;
const kept: Kept[] = [];
let send: ((item: Kept) => void) | undefined;

/** Report an error that the page dealt with itself; the ones nobody caught come from the listeners below. */
export function reportError(error: unknown, handled = true): void {
  const item = { error, handled };
  if (send) send(item);
  else if (kept.length < MOST) kept.push(item);
}

const onError = (event: ErrorEvent) => reportError(event.error ?? event.message, false);
const onRejection = (event: PromiseRejectionEvent) => reportError(event.reason, false);

export async function loadReporter(dsn: string): Promise<void> {
  const { captureException, init, sentryOptions } = await import('./sentry-client');
  init(sentryOptions(dsn));
  // From here Sentry listens itself.
  window.removeEventListener('error', onError);
  window.removeEventListener('unhandledrejection', onRejection);
  send = ({ error, handled }) => { captureException(error, { mechanism: { handled, type: handled ? 'generic' : 'early' } }); };
  for (const item of kept.splice(0)) send(item);
}

/** Listen at once, and load the reporter when the page is loaded and the browser has a moment. */
export function startReporting(dsn: string | undefined): void {
  if (!dsn) return;
  window.addEventListener('error', onError);
  window.addEventListener('unhandledrejection', onRejection);
  const load = () => { loadReporter(dsn).catch(() => undefined); }; // (blocked or offline: the page works without it)
  const soon = () => { if (window.requestIdleCallback) window.requestIdleCallback(load, { timeout: 5000 }); else setTimeout(load, 1000); };
  if (document.readyState === 'complete') soon();
  else window.addEventListener('load', soon, { once: true });
}
