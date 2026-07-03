import type { ReactNode } from "react";

import { AppHeader } from "@/components/layout/app-header";
import { AuthBoundary } from "@/features/auth";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AuthBoundary>
      <div className="flex min-h-svh flex-1 flex-col">
        <AppHeader />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6">
          {children}
        </main>
      </div>
    </AuthBoundary>
  );
}
