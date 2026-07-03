import type { Metadata } from "next";

import { LoginForm } from "@/features/auth";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="from-muted/50 to-background flex min-h-svh flex-1 items-center justify-center bg-gradient-to-b p-4">
      <LoginForm />
    </main>
  );
}
