import { z } from "zod";

export const productStatusOptions = ["active", "inactive"] as const;

const coerceInteger = z.coerce
  .number({ error: "Số lượng tồn là bắt buộc." })
  .int("Số lượng tồn phải là số nguyên.")
  .min(0, "Số lượng tồn phải lớn hơn hoặc bằng 0.");

const coercePrice = z.coerce
  .number({ error: "Giá là bắt buộc." })
  .min(0, "Giá phải lớn hơn hoặc bằng 0.");

function emptyStringToUndefined(value: unknown) {
  if (value === "" || value === null || value === undefined) {
    return undefined;
  }

  return value;
}

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Tên sản phẩm là bắt buộc.")
    .min(3, "Tên sản phẩm phải có ít nhất 3 ký tự."),
  sku: z
    .string()
    .trim()
    .min(1, "SKU là bắt buộc.")
    .min(3, "SKU phải có ít nhất 3 ký tự."),
  price: z.preprocess(emptyStringToUndefined, coercePrice),
  stock: z.preprocess(emptyStringToUndefined, coerceInteger),
  status: z.enum(productStatusOptions, {
    error: "Trạng thái không hợp lệ.",
  }),
  description: z
    .string()
    .trim()
    .max(500, "Mô tả không được vượt quá 500 ký tự.")
    .optional()
    .or(z.literal(""))
    .transform((value) => value || undefined),
});

export type ProductFormInput = z.input<typeof productSchema>;
export type ProductInput = z.output<typeof productSchema>;