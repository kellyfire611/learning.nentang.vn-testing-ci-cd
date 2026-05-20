import { NextRequest } from "next/server";

import { errorResponse, successResponse } from "@/lib/api-response";
import {
  ProductServiceError,
  deleteProduct,
  getProductById,
  updateProduct,
} from "@/lib/services/product.service";

function parseProductId(id: string) {
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new ProductServiceError("ID sản phẩm không hợp lệ.", 400);
  }

  return parsedId;
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const product = await getProductById(parseProductId(id));

    return successResponse(product);
  } catch (error) {
    if (error instanceof ProductServiceError) {
      return errorResponse(error.message, error.status, error.errors);
    }

    return errorResponse("Không thể lấy chi tiết sản phẩm.", 500);
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const product = await updateProduct(parseProductId(id), body);

    return successResponse(product);
  } catch (error) {
    if (error instanceof ProductServiceError) {
      return errorResponse(error.message, error.status, error.errors);
    }

    return errorResponse("Không thể cập nhật sản phẩm.", 500);
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const product = await deleteProduct(parseProductId(id));

    return successResponse(product);
  } catch (error) {
    if (error instanceof ProductServiceError) {
      return errorResponse(error.message, error.status, error.errors);
    }

    return errorResponse("Không thể xóa sản phẩm.", 500);
  }
}