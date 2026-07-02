"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5f5] px-6 py-12">
      <AuthForm
        mode="login"
        onSubmit={async (data) => {
          await api.login(data.username, data.password);
          router.push("/dashboard");
        }}
      />
    </main>
  );
}
