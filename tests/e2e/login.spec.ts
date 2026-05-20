import { expect, test } from "@playwright/test";

test.describe("login flow", () => {
  test("shows an error when credentials are invalid", async ({ page }) => {
    await page.goto("/login");

    await page.getByLabel("Email").fill("wrong@example.com");
    await page.getByLabel("Mật khẩu").fill("abcdef");
    await page.getByRole("button", { name: "Đăng nhập" }).click();

    await expect(page.getByText("Email hoặc mật khẩu không đúng.")).toBeVisible();
  });

  test("redirects to products after successful login", async ({ page }) => {
    await page.goto("/login");

    await page.getByLabel("Email").fill("admin@example.com");
    await page.getByLabel("Mật khẩu").fill("123456");
    await page.getByRole("button", { name: "Đăng nhập" }).click();

    await expect(page).toHaveURL(/\/products/);
    await expect(page.getByRole("heading", { name: "Quản lý sản phẩm" })).toBeVisible();
  });
});