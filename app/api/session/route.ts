import { NextRequest } from "next/server";

import { errorResponse, successResponse } from "@/lib/api-response";
import {
  AUTH_COOKIE_NAME,
  AUTH_COOKIE_VALUE,
  validateDemoCredentials,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validations/login.schema";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const result = loginSchema.safeParse(body);

  if (!result.success) {
    return errorResponse(
      "Thông tin đăng nhập không hợp lệ.",
      400,
      result.error.flatten().fieldErrors,
    );
  }

  if (!validateDemoCredentials(result.data.email, result.data.password)) {
    return errorResponse("Email hoặc mật khẩu không đúng.", 401);
  }

  const response = successResponse({ authenticated: true });
  response.cookies.set(AUTH_COOKIE_NAME, AUTH_COOKIE_VALUE, {
    path: "/",
    maxAge: 60 * 60 * 24,
    sameSite: "lax",
  });

  return response;
}

export async function DELETE() {
  const response = successResponse({ authenticated: false });

  response.cookies.set(AUTH_COOKIE_NAME, "", {
    path: "/",
    maxAge: 0,
    sameSite: "lax",
  });

  return response;
}