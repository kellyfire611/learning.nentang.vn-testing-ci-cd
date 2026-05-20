import { expect, test, type Page } from "@playwright/test";

async function login(page: Page) {
  await page.goto("/login");
  await page.getByLabel("Email").fill("admin@example.com");
  await page.getByLabel("Mật khẩu").fill("123456");
  await page.getByRole("button", { name: "Đăng nhập" }).click();
  await expect(page).toHaveURL(/\/products/);
}

test.describe("products flow", () => {
  test("shows product list from seed data", async ({ page }) => {
    await login(page);

    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByText("Laptop Dell Inspiron")).toBeVisible();
  });

  test("creates a new product", async ({ page }) => {
    const suffix = Date.now();
    const productName = `Sản phẩm Playwright ${suffix}`;
    const sku = `PW-${suffix}`;

    await login(page);
    await page.goto("/products/create");

    await page.getByLabel("Tên sản phẩm").fill(productName);
    await page.getByLabel("SKU").fill(sku);
    await page.getByLabel("Giá").fill("1500000");
    await page.getByLabel("Số lượng tồn kho").fill("9");
    await page.getByLabel("Mô tả").fill("Sản phẩm được tạo bởi Playwright.");
    await page.getByRole("button", { name: "Tạo sản phẩm" }).click();

    await expect(page).toHaveURL(/\/products\?message=/);
    await expect(page.getByText("Tạo sản phẩm thành công.")).toBeVisible();
    await expect(page.getByText(productName)).toBeVisible();
  });

  test("shows validation messages on empty create form", async ({ page }) => {
    await login(page);
    await page.goto("/products/create");

    await page.getByRole("button", { name: "Tạo sản phẩm" }).click();

    await expect(page.getByText("Tên sản phẩm là bắt buộc.")).toBeVisible();
    await expect(page.getByText("SKU là bắt buộc.")).toBeVisible();
    await expect(page.getByText("Giá là bắt buộc.")).toBeVisible();
    await expect(page.getByText("Số lượng tồn là bắt buộc.")).toBeVisible();
  });

  test("filters products by search keyword", async ({ page }) => {
    await login(page);

    await page.getByPlaceholder("Tìm theo tên sản phẩm hoặc SKU").fill("Logitech");
    await page.getByRole("button", { name: "Tìm kiếm" }).click();

    await expect(page.getByText("Chuột Logitech M331")).toBeVisible();
    await expect(page.getByText("Laptop Dell Inspiron")).not.toBeVisible();
  });

  test("deletes a product after confirmation", async ({ page }) => {
    const suffix = Date.now();
    const productName = `Xóa sản phẩm ${suffix}`;
    const sku = `DEL-${suffix}`;

    await login(page);
    await page.goto("/products/create");

    await page.getByLabel("Tên sản phẩm").fill(productName);
    await page.getByLabel("SKU").fill(sku);
    await page.getByLabel("Giá").fill("990000");
    await page.getByLabel("Số lượng tồn kho").fill("3");
    await page.getByRole("button", { name: "Tạo sản phẩm" }).click();

    await expect(page.getByText(productName)).toBeVisible();

    const row = page.getByRole("row", { name: new RegExp(productName) });
    await row.getByRole("button", { name: "Xóa" }).click();
    await page.getByRole("button", { name: "Xác nhận xóa" }).click();

    await expect(page.getByText("Xóa sản phẩm thành công.")).toBeVisible();
    await expect(page.getByText(productName)).not.toBeVisible();
  });
});