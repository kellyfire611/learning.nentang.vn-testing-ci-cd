import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { Navbar } from "@/components/Navbar";
import { ProductForm } from "@/components/ProductForm";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_VALUE } from "@/lib/auth";
import {
  ProductServiceError,
  getProductById,
} from "@/lib/services/product.service";

type EditProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditProductPage({ params }: EditProductPageProps) {
  const cookieStore = await cookies();
  const isLoggedIn =
    cookieStore.get(AUTH_COOKIE_NAME)?.value === AUTH_COOKIE_VALUE;

  if (!isLoggedIn) {
    redirect("/login");
  }

  const { id } = await params;
  const productId = Number(id);
  let product;

  try {
    product = await getProductById(productId);
  } catch (error) {
    if (error instanceof ProductServiceError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-8">
        <section>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            Chỉnh sửa sản phẩm
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">
            Cập nhật thông tin sản phẩm
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Dữ liệu được load theo ID và cập nhật qua API route của Next.js App Router.
          </p>
        </section>

        <ProductForm mode="edit" product={product} />
      </main>
    </div>
  );
}