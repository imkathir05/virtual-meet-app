"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ZoomLogo } from "@/components/zoom/ZoomLogo";

type AuthFormProps = {
  mode: "login" | "register";
  onSubmit: (data: Record<string, string>) => Promise<void>;
};

export default function AuthForm({ mode, onSubmit }: AuthFormProps) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries()) as Record<string, string>;

    try {
      await onSubmit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8 flex flex-col items-center">
        <ZoomLogo className="h-12 w-12" />
        <h1 className="mt-4 text-2xl font-semibold text-[#232333]">
          {mode === "login" ? "Sign In" : "Sign Up"}
        </h1>
      </div>

      <div className="rounded-lg border border-[#e5e5e5] bg-white p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-[#232333]">
                Display name
              </span>
              <input
                name="display_name"
                className="w-full rounded-md border border-[#ced4da] px-3 py-2.5 text-[#232333] outline-none focus:border-[#0E72ED] focus:ring-2 focus:ring-[#0E72ED]/20"
                placeholder="Your name"
              />
            </label>
          )}

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-[#232333]">
              Username
            </span>
            <input
              name="username"
              required
              className="w-full rounded-md border border-[#ced4da] px-3 py-2.5 text-[#232333] outline-none focus:border-[#0E72ED] focus:ring-2 focus:ring-[#0E72ED]/20"
            />
          </label>

          {mode === "register" && (
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-[#232333]">
                Email
              </span>
              <input
                name="email"
                type="email"
                required
                className="w-full rounded-md border border-[#ced4da] px-3 py-2.5 text-[#232333] outline-none focus:border-[#0E72ED] focus:ring-2 focus:ring-[#0E72ED]/20"
              />
            </label>
          )}

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-[#232333]">
              Password
            </span>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              className="w-full rounded-md border border-[#ced4da] px-3 py-2.5 text-[#232333] outline-none focus:border-[#0E72ED] focus:ring-2 focus:ring-[#0E72ED]/20"
            />
          </label>

          {error && (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-[#0E72ED] py-3 font-medium text-white hover:bg-[#0c63d4] disabled:opacity-60"
          >
            {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#747487]">
          {mode === "login" ? (
            <>
              New to Zoom?{" "}
              <Link href="/register" className="text-[#0E72ED] hover:underline">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login" className="text-[#0E72ED] hover:underline">
                Sign In
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
