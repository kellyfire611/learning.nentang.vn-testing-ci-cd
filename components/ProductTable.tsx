"use client";

import type { Product } from "@prisma/client";
import Link from "next/link";
import { useState } from "react";

import { formatCurrency } from "@/lib/format";

import { ConfirmDialog } from "./ConfirmDialog";

type ProductTableProps = {
  initialProducts: Product[];
};

export function ProductTable({ initialProducts }: ProductTableProps) {
  const [products, setProducts] = useState(initialProducts);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!activeProduct) {
      return;
    }

    setIsDeleting(true);

    const response = await fetch(`/api/products/${activeProduct.id}`, {
      method: "DELETE",
    });

    const payload = (await response.json()) as {
      success: boolean;
      message?: string;
    };

    if (!response.ok || !payload.success) {
      setFeedback(payload.message ?? "Không thể xóa sản phẩm.");
      setIsDeleting(false);
      setActiveProduct(null);
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== activeProduct.id),
    );
    setFeedback("Xóa sản phẩm thành công.");
    setIsDeleting(false);
    setActiveProduct(null);
  }

  return (
    <>
      {feedback ? (
        <div className="rounded-2xl border border-primary/15 bg-primary/10 px-4 py-3 text-sm text-primary">
          {feedback}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-xl shadow-black/5">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-sm">
            <thead className="bg-surface-strong/50">
              <tr className="text-left text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                <th className="px-4 py-4">ID</th>
                <th className="px-4 py-4">Tên sản phẩm</th>
                <th className="px-4 py-4">SKU</th>
                <th className="px-4 py-4">Giá</th>
                <th className="px-4 py-4">Tồn kho</th>
                <th className="px-4 py-4">Trạng thái</th>
                <th className="px-4 py-4">Ngày tạo</th>
                <th className="px-4 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-muted">
                    Chưa có sản phẩm phù hợp với điều kiện tìm kiếm.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="align-top">
                    <td className="px-4 py-4 text-muted">#{product.id}</td>
                    <td className="px-4 py-4 font-medium text-foreground">
                      <div>{product.name}</div>
                      {product.description ? (
                        <p className="mt-1 max-w-xs text-xs leading-5 text-muted">
                          {product.description}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-4 text-muted">{product.sku}</td>
                    <td className="px-4 py-4 text-muted">{formatCurrency(product.price)}</td>
                    <td className="px-4 py-4 text-muted">{product.stock}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          product.status === "active"
                            ? "bg-primary/10 text-primary"
                            : "bg-zinc-200 text-zinc-700"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-muted">
                      {new Intl.DateTimeFormat("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      }).format(product.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/products/${product.id}/edit`}
                          className="rounded-full border border-border px-3 py-2 text-xs font-semibold text-foreground transition hover:bg-surface-strong"
                        >
                          Sửa
                        </Link>
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="rounded-full bg-danger px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        title="Xóa sản phẩm"
        description={`Bạn có chắc chắn muốn xóa sản phẩm \"${activeProduct?.name ?? ""}\" không?`}
        isOpen={Boolean(activeProduct)}
        isSubmitting={isDeleting}
        onCancel={() => setActiveProduct(null)}
        onConfirm={handleDelete}
      />
    </>
  );
}