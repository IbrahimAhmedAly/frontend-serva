import { apiClient } from "@/lib/api-client";

import {
  authResultSchema,
  tokensSchema,
  type AuthResult,
  type LoginFormValues,
  type Tokens,
} from "../schemas";

export async function login({
  workspace,
  email,
  password,
}: LoginFormValues): Promise<AuthResult> {
  const data = await apiClient<unknown>("/auth/login", {
    method: "POST",
    skipAuth: true,
    headers: { "X-Tenant-Id": workspace },
    body: { email, password },
  });
  return authResultSchema.parse(data);
}

export async function logout(): Promise<void> {
  await apiClient<void>("/auth/logout", { method: "POST" });
}

export async function refresh(refreshToken: string): Promise<Tokens> {
  const data = await apiClient<unknown>("/auth/refresh", {
    method: "POST",
    skipAuth: true,
    skipRefresh: true,
    body: { refreshToken },
  });
  return tokensSchema.parse(data);
}
