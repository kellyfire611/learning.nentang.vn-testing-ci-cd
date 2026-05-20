import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { ProductTable } from "@/components/ProductTable";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_VALUE } from "@/lib/auth";
import { getProducts } from "@/lib/services/product.service";

type ProductsPageProps = {
  searchParams: Promise<{
    message?: string;
    search?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const cookieStore = await cookies();
  const isLoggedIn =
    cookieStore.get(AUTH_COOKIE_NAME)?.value === AUTH_COOKIE_VALUE;

  if (!isLoggedIn) {
    redirect("/login");
  }

  const { message, search } = await searchParams;
  const products = await getProducts(search);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8">
        <section className="rounded-[2rem] border border-border bg-surface p-6 shadow-lg shadow-black/5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Danh sách sản phẩm
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-foreground">
                Quản lý sản phẩm
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted">
                Tìm kiếm theo tên hoặc SKU, sau đó chỉnh sửa hoặc xóa trực tiếp từ danh sách.
              </p>
            </div>

            <form className="flex w-full max-w-xl gap-3" action="/products">
              <input
                type="text"
                name="search"
                defaultValue={search}
                placeholder="Tìm theo tên sản phẩm hoặc SKU"
                className="flex-1 rounded-full border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
              />
              <button
                type="submit"
                className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong"
              >
                Tìm kiếm
              </button>
              <Link
                href="/products"
                className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-strong"
              >
                Reset
              </Link>
            </form>
          </div>
        </section>

        {message ? (
          <div className="rounded-2xl border border-primary/15 bg-primary/10 px-4 py-3 text-sm text-primary">
            {message}
          </div>
        ) : null}

        <ProductTable initialProducts={products} />
      </main>
    </div>
  );
}