"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { SILENT_ERROR_META } from "@/lib/query-client";

import { useAuthStore } from "../stores/auth-store";
import { logout } from "./auth.api";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);

  return useMutation({
    meta: SILENT_ERROR_META,
    mutationFn: logout,
    onSettled: () => {
      clearSession();
      queryClient.clear();
      router.replace("/login");
    },
  });
}
