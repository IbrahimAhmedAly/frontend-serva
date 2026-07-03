"use client";

import { useShallow } from "zustand/react/shallow";

import { useAuthStore } from "../stores/auth-store";

export function useAuth() {
  return useAuthStore(
    useShallow((state) => ({
      user: state.user,
      tenant: state.tenant,
      isAuthenticated: Boolean(state.accessToken),
    })),
  );
}
