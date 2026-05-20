"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { loginSchema, type LoginInput } from "@/lib/validations/login.schema";

export function LoginForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    formState: { errors, isSubmitting },
    register,
    handleSubmit,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@example.com",
      password: "123456",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    const response = await fetch("/api/session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    const payload = (await response.json()) as {
      success: boolean;
      message?: string;
    };

    if (!response.ok || !payload.success) {
      setSubmitError(payload.message ?? "Không thể đăng nhập.");
      return;
    }

    router.push("/products");
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-[2rem] border border-border bg-surface p-8 shadow-xl shadow-black/5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
          Đăng nhập giả lập
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground">
          Product Management Demo
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Dùng tài khoản demo để thực hành test form, API và E2E trong pipeline CI/CD.
        </p>
      </div>

      <div className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">Email</span>
          <input
            {...register("email")}
            type="email"
            placeholder="admin@example.com"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
          />
          {errors.email ? (
            <span className="mt-2 block text-sm text-danger">{errors.email.message}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">Mật khẩu</span>
          <input
            {...register("password")}
            type="password"
            placeholder="123456"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 outline-none transition focus:border-primary"
          />
          {errors.password ? (
            <span className="mt-2 block text-sm text-danger">{errors.password.message}</span>
          ) : null}
        </label>
      </div>

      {submitError ? (
        <div className="rounded-2xl border border-danger/20 bg-danger/10 px-4 py-3 text-sm text-danger">
          {submitError}
        </div>
      ) : null}

      <button
        type="submit"
        className="w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>

      <div className="rounded-2xl bg-surface-strong/60 px-4 py-3 text-sm text-muted">
        <p>Email: admin@example.com</p>
        <p>Password: 123456</p>
      </div>
    </form>
  );
}