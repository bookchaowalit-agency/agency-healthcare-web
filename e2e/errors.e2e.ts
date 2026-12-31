import { expect, test } from "@playwright/test";

// Plain Playwright on purpose: a 404 is the expected answer here, so the shared fixture (which fails on any 4xx) is not used.

test("an unknown address gets the 404 page, and it leads back home", async ({ page }) => {
  const response = await page.goto("/no-such-page/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("ไม่พบหน้านี้");
  await page.getByRole("main").getByRole("link", { name: "กลับหน้าแรก" }).click();
  await expect(page).toHaveURL(/^http:\/\/localhost:\d+\/$/);
});

test("an unknown service address is a 404, not a service page", async ({ request }) => {
  const response = await request.get("/services/not-a-service/");
  expect(response.status()).toBe(404);
});
