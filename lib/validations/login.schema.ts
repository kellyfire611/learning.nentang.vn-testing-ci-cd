import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email là bắt buộc.")
    .email("Email không đúng định dạng."),
  password: z
    .string()
    .min(1, "Mật khẩu là bắt buộc.")
    .min(6, "Mật khẩu phải có ít nhất 6 ký tự."),
});

export type LoginInput = z.infer<typeof loginSchema>;