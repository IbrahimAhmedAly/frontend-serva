"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { SILENT_ERROR_META } from "@/lib/query-client";

import { useAuthStore } from "../stores/auth-store";
import { login } from "./auth.api";

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    meta: SILENT_ERROR_META,
    mutationFn: login,
    onSuccess: (result) => {
      queryClient.clear();
      setSession(result);
      router.replace("/board");
    },
  });
}
