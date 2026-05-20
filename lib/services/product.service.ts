import { Prisma, PrismaClient } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { productSchema, type ProductInput } from "@/lib/validations/product.schema";

type ProductDbClient = PrismaClient | Prisma.TransactionClient;

export class ProductServiceError extends Error {
  status: number;
  errors?: unknown;

  constructor(message: string, status = 400, errors?: unknown) {
    super(message);
    this.name = "ProductServiceError";
    this.status = status;
    this.errors = errors;
  }
}

function validateProductInput(input: unknown): ProductInput {
  const result = productSchema.safeParse(input);

  if (!result.success) {
    throw new ProductServiceError(
      "Dữ liệu sản phẩm không hợp lệ.",
      400,
      result.error.flatten().fieldErrors,
    );
  }

  return result.data;
}

async function ensureUniqueSku(
  db: ProductDbClient,
  sku: string,
  productId?: number,
) {
  const existingProduct = await db.product.findUnique({ where: { sku } });

  if (existingProduct && existingProduct.id !== productId) {
    throw new ProductServiceError("SKU đã tồn tại.", 400, {
      sku: ["SKU đã tồn tại."],
    });
  }
}

export async function getProducts(search?: string, db: ProductDbClient = prisma) {
  const keyword = search?.trim();

  return db.product.findMany({
    where: keyword
      ? {
          OR: [
            { name: { contains: keyword } },
            { sku: { contains: keyword } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductById(id: number, db: ProductDbClient = prisma) {
  const product = await db.product.findUnique({ where: { id } });

  if (!product) {
    throw new ProductServiceError("Không tìm thấy sản phẩm.", 404);
  }

  return product;
}

export async function createProduct(
  input: unknown,
  db: ProductDbClient = prisma,
) {
  const data = validateProductInput(input);
  await ensureUniqueSku(db, data.sku);

  return db.product.create({ data });
}

export async function updateProduct(
  id: number,
  input: unknown,
  db: ProductDbClient = prisma,
) {
  await getProductById(id, db);

  const data = validateProductInput(input);
  await ensureUniqueSku(db, data.sku, id);

  return db.product.update({
    where: { id },
    data,
  });
}

export async function deleteProduct(id: number, db: ProductDbClient = prisma) {
  await getProductById(id, db);

  return db.product.delete({ where: { id } });
}