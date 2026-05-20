"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export function Navbar() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/session", {
      method: "DELETE",
    });

    router.push("/login");
    router.refresh();
  }

  return (
    <header className="border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            AI CI/CD Testing Demo
          </p>
          <Link href="/products" className="mt-1 block text-xl font-semibold text-foreground">
            Product Management Demo
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/products/create"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-strong"
          >
            Thêm sản phẩm
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface-strong"
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </header>
  );
}