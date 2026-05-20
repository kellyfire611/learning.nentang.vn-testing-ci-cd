import { NextRequest } from "next/server";

import { errorResponse, successResponse } from "@/lib/api-response";
import {
  ProductServiceError,
  createProduct,
  getProducts,
} from "@/lib/services/product.service";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("search") ?? undefined;

  try {
    const products = await getProducts(search);
    return successResponse(products);
  } catch (error) {
    if (error instanceof ProductServiceError) {
      return errorResponse(error.message, error.status, error.errors);
    }

    return errorResponse("Không thể lấy danh sách sản phẩm.", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const product = await createProduct(body);

    return successResponse(product, { status: 201 });
  } catch (error) {
    if (error instanceof ProductServiceError) {
      return errorResponse(error.message, error.status, error.errors);
    }

    return errorResponse("Không thể tạo sản phẩm.", 500);
  }
}