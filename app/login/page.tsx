import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="rounded-[2.5rem] bg-primary px-8 py-10 text-white shadow-2xl shadow-primary/20">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
            Khóa học thực hành
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight">
            Kiểm thử thông minh với AI trong quy trình CI/CD
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/80">
            Repo này tập trung vào những flow dễ dạy: login giả lập, CRUD sản phẩm,
            validation, Prisma, unit test, API test, E2E test và GitHub Actions.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/10 p-5">
              <p className="text-sm font-semibold">Mục tiêu lớp học</p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Hiểu cách AI hỗ trợ sinh test case, debug lỗi pipeline và tăng tốc kiểm thử.
              </p>
            </div>
            <div className="rounded-3xl bg-white/10 p-5">
              <p className="text-sm font-semibold">Stack demo</p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Next.js App Router, Prisma SQLite, Vitest, Playwright, GitHub Actions.
              </p>
            </div>
          </div>
        </section>

        <LoginForm />
      </div>
    </main>
  );
}