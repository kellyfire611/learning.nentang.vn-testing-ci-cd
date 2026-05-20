import { describe, expect, it } from "vitest";

import { productSchema } from "@/lib/validations/product.schema";

const validProduct = {
  name: "Laptop Dell Inspiron",
  sku: "DELL-001",
  price: 18990000,
  stock: 12,
  status: "active",
  description: "Laptop văn phòng",
};

describe("productSchema", () => {
  it("fails when name is empty", () => {
    const result = productSchema.safeParse({ ...validProduct, name: "" });

    expect(result.success).toBe(false);
  });

  it("fails when name is shorter than 3 characters", () => {
    const result = productSchema.safeParse({ ...validProduct, name: "ab" });

    expect(result.success).toBe(false);
  });

  it("fails when sku is empty", () => {
    const result = productSchema.safeParse({ ...validProduct, sku: "" });

    expect(result.success).toBe(false);
  });

  it("fails when price is negative", () => {
    const result = productSchema.safeParse({ ...validProduct, price: -1000 });

    expect(result.success).toBe(false);
  });

  it("fails when stock is negative", () => {
    const result = productSchema.safeParse({ ...validProduct, stock: -1 });

    expect(result.success).toBe(false);
  });

  it("fails when status is invalid", () => {
    const result = productSchema.safeParse({
      ...validProduct,
      status: "draft",
    });

    expect(result.success).toBe(false);
  });

  it("passes when data is valid", () => {
    const result = productSchema.safeParse(validProduct);

    expect(result.success).toBe(true);
  });
});