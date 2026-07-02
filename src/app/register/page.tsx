"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5f5] px-6 py-12">
      <AuthForm
        mode="register"
        onSubmit={async (data) => {
          await api.register({
            username: data.username,
            email: data.email,
            password: data.password,
            display_name: data.display_name,
          });
          await api.login(data.username, data.password);
          router.push("/dashboard");
        }}
      />
    </main>
  );
}
