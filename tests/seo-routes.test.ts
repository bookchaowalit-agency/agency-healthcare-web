import { afterEach, describe, expect, it, vi } from "vitest";

// Drops the AI training opt-out rule (the first rule, ai-training-opt-out) so the assertions
// below keep checking the site's own robots rules; the opt-out itself is tested at the end.
function stripAiOptOut<T extends { rules?: unknown }>(result: T): T {
  const rules = (Array.isArray(result.rules) ? result.rules : [result.rules]).slice(1);
  return { ...result, rules: rules.length === 1 ? rules[0] : rules } as T;
}


async function loadRoutes(env: Record<string, string>) {
  vi.resetModules();
  for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value);
  const [{ default: robots }, { default: sitemap }, { pseoService }] = await Promise.all([
    import("@/app/robots"),
    import("@/app/sitemap"),
    import("@/lib/pseo"),
  ]);
  return { robots, sitemap, pseoService };
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("robots and sitemap", () => {
  it("disallow search crawlers and list nothing by default (noindex build), but let link-preview bots fetch the social card", async () => {
    const { robots, sitemap } = await loadRoutes({ NEXT_PUBLIC_SITE_URL: "", NEXT_PUBLIC_SITE_INDEXABLE: "" });
    expect(stripAiOptOut(robots())).toEqual({ rules: [{ userAgent: expect.arrayContaining(['Twitterbot', 'facebookexternalhit']), allow: '/' }, { userAgent: '*', disallow: '/' }] });
    expect(sitemap()).toEqual([]);
  });

  it("stay closed when only the URL is set", async () => {
    const { robots, sitemap } = await loadRoutes({ NEXT_PUBLIC_SITE_URL: "https://example.com", NEXT_PUBLIC_SITE_INDEXABLE: "" });
    expect(stripAiOptOut(robots())).toEqual({ rules: [{ userAgent: expect.arrayContaining(['Twitterbot', 'facebookexternalhit']), allow: '/' }, { userAgent: '*', disallow: '/' }] });
    expect(sitemap()).toEqual([]);
  });

  it("open up and list the canonical (trailing-slash) pages only when approved", async () => {
    const { robots, sitemap, pseoService } = await loadRoutes({ NEXT_PUBLIC_SITE_URL: "https://example.com", NEXT_PUBLIC_SITE_INDEXABLE: "true" });
    expect(stripAiOptOut(robots())).toEqual({ rules: { userAgent: "*", allow: "/" }, sitemap: "https://example.com/sitemap.xml" });
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://example.com/",
      "https://example.com/services/",
      `https://example.com/services/${pseoService.slug}/`,
    ]);
  });
});

describe("AI training opt-out (ai-training-opt-out)", () => {
  it("puts the training-crawler rule first and leaves search engines and AI assistants out of it", async () => {
    const { default: robotsRoute } = await import("@/app/robots");
    const result = robotsRoute();
    const first = (result.rules as { userAgent?: string | string[]; disallow?: string | string[] }[])[0];
    expect(first.disallow).toBe("/");
    expect(first.userAgent).toEqual(expect.arrayContaining(["GPTBot", "CCBot", "Google-Extended", "Applebot-Extended"]));
    for (const bot of ["Googlebot", "Bingbot", "Applebot", "ChatGPT-User", "OAI-SearchBot", "Claude-User"]) {
      expect(first.userAgent).not.toContain(bot);
    }
  });
});
