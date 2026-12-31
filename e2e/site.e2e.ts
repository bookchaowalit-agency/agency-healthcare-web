import type { Page } from "@playwright/test";
import { expect, open, ready, test } from "./fixtures";

// This site is not open for requests: it has no form, and the only contact step is the mail link for feedback
// about the website. The journeys check that link without opening a mail program, so nothing is ever sent.

const mail = "mailto:bookchaowalit.work@gmail.com";

/** The page may only read from this site: nothing posted, no other host, no query but Next.js's own prefetch one. */
function sentElsewhere(page: Page, baseURL: string) {
  const sent: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    const reads = request.method() === "GET" || request.method() === "HEAD";
    const query = [...url.searchParams.keys()].some((key) => key !== "_rsc");
    if (!reads || query || url.origin !== new URL(baseURL).origin)
      sent.push(`${request.method()} ${request.url()}`);
  });
  return sent;
}

test("a visitor finds the service, reads it, reaches the contact step and goes back home", async ({
  page,
  baseURL,
}) => {
  const sent = sentElsewhere(page, baseURL!);
  await open(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.getByRole("navigation", { name: "เมนูหลัก" }).getByRole("link", { name: "บริการ" }).click();
  await expect(page).toHaveURL(/\/services\/[^/]+\/$/);
  await ready(page);
  await expect(page.getByRole("heading", { name: "เริ่มอย่างไร" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "สิ่งที่จะได้", exact: true })).toBeVisible();

  // The wording differs per site; the link that answers "when can I ask?" is the one to the readiness section.
  await page.getByRole("main").locator('a[href="#readiness"]').click();
  await expect(page).toHaveURL(/#readiness$/);
  await expect(page.locator("#readiness").getByRole("heading")).toBeInViewport();

  await expect(page.getByRole("link", { name: "แจ้งปัญหาเว็บไซต์" })).toHaveAttribute("href", mail);
  await expect(page.locator("form, input, textarea, select")).toHaveCount(0);

  await page.getByRole("link", { name: "กลับหน้าแรก" }).click();
  await expect(page).toHaveURL(/^http:\/\/localhost:\d+\/$/);
  expect(sent).toEqual([]);
});

test("from the services list the visitor opens the service and finds the way back to the list", async ({
  page,
}) => {
  await open(page, "/services/");
  const card = page.getByRole("main").getByRole("link").first();
  const title = await card.getByRole("heading").innerText();
  await card.click();
  await expect(page).toHaveURL(/\/services\/[^/]+\/$/);
  await ready(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  await page.getByRole("main").getByRole("link", { name: "บริการ", exact: true }).click();
  await expect(page).toHaveURL(/\/services\/$/);
});

test("the main button on the home page jumps to the offer, and readiness leads on to all groups", async ({
  page,
}) => {
  await open(page);
  await page.locator('main a[href="#offer"]').first().click();
  await expect(page).toHaveURL(/#offer$/);
  await expect(page.locator("#offer").getByRole("heading").first()).toBeInViewport();
  await expect(
    page.locator("#readiness").getByRole("link", { name: "ดูทั้ง 14 กลุ่มงาน" }),
  ).toHaveAttribute("href", "https://agency.bookchaowalit.com/agencies");
});

test("search engines are kept out: robots disallows all, the sitemap lists no pages, the home page is noindex", async ({
  page,
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /");
  expect(robots).not.toMatch(/^Sitemap:/m);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("<url>");
  await open(page);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
