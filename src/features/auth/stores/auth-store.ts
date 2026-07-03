import { toast } from "sonner";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { clearAuthCookie, setAuthCookie } from "@/lib/auth-cookie";
import { registerSessionController } from "@/lib/session";

import { refresh as refreshRequest } from "../api/auth.api";
import type { AuthResult, AuthUser, Tenant, Tokens } from "../schemas";

interface AuthState {
  user: AuthUser | null;
  tenant: Tenant | null;
  accessToken: string | null;
  refreshToken: string | null;
  hasHydrated: boolean;

  setSession: (result: AuthResult) => void;
  setTokens: (tokens: Tokens) => void;
  clearSession: () => void;
  setHasHydrated: (value: boolean) => void;
}

const EMPTY_SESSION = {
  user: null,
  tenant: null,
  accessToken: null,
  refreshToken: null,
} satisfies Pick<AuthState, "user" | "tenant" | "accessToken" | "refreshToken">;

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      ...EMPTY_SESSION,
      hasHydrated: false,

      setSession: ({ user, tenant, tokens }) => {
        setAuthCookie();
        set({
          user,
          tenant,
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        });
      },
      setTokens: ({ accessToken, refreshToken }) =>
        set({ accessToken, refreshToken }),
      clearSession: () => {
        clearAuthCookie();
        set(EMPTY_SESSION);
      },
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "serva-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        tenant: state.tenant,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
        if (state?.accessToken) setAuthCookie();
      },
    },
  ),
);

let refreshPromise: Promise<string | null> | null = null;

registerSessionController({
  getAccessToken: () => useAuthStore.getState().accessToken,

  refreshAccessToken: () => {
    refreshPromise ??= (async () => {
      const token = useAuthStore.getState().refreshToken;
      if (!token) return null;
      try {
        const tokens = await refreshRequest(token);
        useAuthStore.getState().setTokens(tokens);
        return tokens.accessToken;
      } catch {
        return null;
      }
    })().finally(() => {
      refreshPromise = null;
    });

    return refreshPromise;
  },

  onSessionExpired: () => {
    if (!useAuthStore.getState().accessToken) return;
    useAuthStore.getState().clearSession();
    toast.error("Your session has expired. Please sign in again.");
  },
});
