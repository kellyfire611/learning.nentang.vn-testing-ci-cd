import path from "node:path";

import { PrismaClient } from "@prisma/client";
import { afterAll, beforeEach, describe, expect, it } from "vitest";

import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "@/lib/services/product.service";

const testDatabaseUrl = `file:${path
  .join(process.cwd(), "prisma", "test.db")
  .replace(/\\/g, "/")}`;

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: testDatabaseUrl,
    },
  },
});

describe("product service", () => {
  beforeEach(async () => {
    await prisma.product.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("creates a product", async () => {
    const product = await createProduct(
      {
        name: "Webcam học online",
        sku: "WEBCAM-001",
        price: 750000,
        stock: 10,
        status: "active",
        description: "Thiết bị test tạo mới",
      },
      prisma,
    );

    expect(product.id).toBeTypeOf("number");
    expect(product.sku).toBe("WEBCAM-001");
  });

  it("returns products list", async () => {
    await createProduct(
      {
        name: "Chuột test",
        sku: "MOUSE-001",
        price: 250000,
        stock: 15,
        status: "active",
      },
      prisma,
    );

    const products = await getProducts(undefined, prisma);

    expect(products).toHaveLength(1);
    expect(products[0]?.name).toBe("Chuột test");
  });

  it("updates a product", async () => {
    const created = await createProduct(
      {
        name: "USB test",
        sku: "USB-001",
        price: 120000,
        stock: 30,
        status: "active",
      },
      prisma,
    );

    const updated = await updateProduct(
      created.id,
      {
        name: "USB test updated",
        sku: "USB-001",
        price: 140000,
        stock: 28,
        status: "inactive",
      },
      prisma,
    );

    expect(updated.name).toBe("USB test updated");
    expect(updated.status).toBe("inactive");
  });

  it("deletes a product", async () => {
    const created = await createProduct(
      {
        name: "Balo test",
        sku: "BALO-001",
        price: 320000,
        stock: 18,
        status: "active",
      },
      prisma,
    );

    await deleteProduct(created.id, prisma);

    const products = await getProducts(undefined, prisma);
    expect(products).toHaveLength(0);
  });

  it("fails validation when name is missing", async () => {
    await expect(
      createProduct(
        {
          name: "",
          sku: "INVALID-001",
          price: 1000,
          stock: 1,
          status: "active",
        },
        prisma,
      ),
    ).rejects.toMatchObject({
      message: "Dữ liệu sản phẩm không hợp lệ.",
      status: 400,
    });
  });

  it("fails when sku is duplicated", async () => {
    await createProduct(
      {
        name: "Laptop test",
        sku: "SKU-DUP-001",
        price: 1000,
        stock: 1,
        status: "active",
      },
      prisma,
    );

    await expect(
      createProduct(
        {
          name: "Laptop khác",
          sku: "SKU-DUP-001",
          price: 2000,
          stock: 2,
          status: "active",
        },
        prisma,
      ),
    ).rejects.toMatchObject({
      message: "SKU đã tồn tại.",
      status: 400,
    });
  });
});