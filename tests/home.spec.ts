import { expect, test } from "@playwright/test";

import { SITE_NAME } from "../src/lib/site";

test("home page loads and shows core UI", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("link", { name: SITE_NAME }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bài viết mới nhất" })).toBeVisible();
  await expect(page.getByPlaceholder("Tìm kiếm bài viết...")).toBeVisible();
});

test("header navigation works for auth links", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: "Đăng nhập" }).click();
  await expect(page).toHaveURL(/\/login$/);

  await page.goto("/");
  await page.getByRole("link", { name: "Bắt đầu", exact: true }).click();
  await expect(page).toHaveURL(/\/register$/);
});
