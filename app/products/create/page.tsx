import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { ProductForm } from "@/components/ProductForm";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_VALUE } from "@/lib/auth";

export default async function CreateProductPage() {
  const cookieStore = await cookies();
  const isLoggedIn =
    cookieStore.get(AUTH_COOKIE_NAME)?.value === AUTH_COOKIE_VALUE;

  if (!isLoggedIn) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-8">
        <section>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            Thêm sản phẩm
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">
            Tạo sản phẩm mới
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Form này dùng chung schema Zod với API để dễ dạy validation ở cả frontend và backend.
          </p>
        </section>

        <ProductForm mode="create" />
      </main>
    </div>
  );
}