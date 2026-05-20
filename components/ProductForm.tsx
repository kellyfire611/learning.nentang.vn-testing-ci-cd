"use client";

import type { Product } from "@prisma/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  type ProductFormInput,
  productSchema,
  productStatusOptions,
  type ProductInput,
} from "@/lib/validations/product.schema";

type ProductFormProps = {
  mode: "create" | "edit";
  product?: Product;
};

type ApiErrorPayload = {
  success: false;
  message: string;
  errors?: Record<string, string[] | undefined>;
};

const defaultValues: ProductFormInput = {
  name: "",
  sku: "",
  price: "",
  stock: "",
  status: "active",
  description: "",
};

export function ProductForm({ mode, product }: ProductFormProps) {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    formState: { errors, isSubmitting },
    register,
    setError,
    handleSubmit,
  } = useForm<ProductFormInput, unknown, ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: product
      ? {
          name: product.name,
          sku: product.sku,
          price: product.price,
          stock: product.stock,
          status: product.status as ProductInput["status"],
          description: product.description ?? "",
        }
      : defaultValues,
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    const endpoint = mode === "create" ? "/api/products" : `/api/products/${product?.id}`;
    const method = mode === "create" ? "POST" : "PUT";

    const response = await fetch(endpoint, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    const payload = (await response.json()) as ApiErrorPayload | { success: true };

    if (!response.ok || !payload.success) {
      const apiError = payload as ApiErrorPayload;

      if (apiError.errors) {
        Object.entries(apiError.errors).forEach(([field, messages]) => {
          const message = messages?.[0];

          if (message) {
            setError(field as keyof ProductFormInput, { message });
          }
        });
      }

      setSubmitError(apiError.message);
      return;
    }

    const successMessage =
      mode === "create"
        ? "Tạo sản phẩm thành công."
        : "Cập nhật sản phẩm thành công.";

    router.push(`/products?message=${encodeURIComponent(successMessage)}`);
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6 rounded-[2rem] border border-border bg-surface p-8 shadow-xl shadow-black/5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">Tên sản phẩm</span>
          <input
            {...register("name")}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
            placeholder="Ví dụ: Chuột Logitech M331"
          />
          {errors.name ? (
            <span className="mt-2 block text-sm text-danger">{errors.name.message}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">SKU</span>
          <input
            {...register("sku")}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
            placeholder="Ví dụ: LOGI-M331"
          />
          {errors.sku ? (
            <span className="mt-2 block text-sm text-danger">{errors.sku.message}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">Giá</span>
          <input
            {...register("price")}
            type="number"
            min="0"
            step="1000"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
          />
          {errors.price ? (
            <span className="mt-2 block text-sm text-danger">{errors.price.message}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">Số lượng tồn kho</span>
          <input
            {...register("stock")}
            type="number"
            min="0"
            step="1"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
          />
          {errors.stock ? (
            <span className="mt-2 block text-sm text-danger">{errors.stock.message}</span>
          ) : null}
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">Trạng thái</span>
        <select
          {...register("status")}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
        >
          {productStatusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        {errors.status ? (
          <span className="mt-2 block text-sm text-danger">{errors.status.message}</span>
        ) : null}
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">Mô tả</span>
        <textarea
          {...register("description")}
          rows={4}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
          placeholder="Mô tả ngắn về sản phẩm"
        />
        {errors.description ? (
          <span className="mt-2 block text-sm text-danger">{errors.description.message}</span>
        ) : null}
      </label>

      {submitError ? (
        <div className="rounded-2xl border border-danger/20 bg-danger/10 px-4 py-3 text-sm text-danger">
          {submitError}
        </div>
      ) : null}

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push("/products")}
          className="rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition hover:bg-surface-strong"
        >
          Quay lại
        </button>
        <button
          type="submit"
          className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Đang lưu..."
            : mode === "create"
              ? "Tạo sản phẩm"
              : "Cập nhật sản phẩm"}
        </button>
      </div>
    </form>
  );
}