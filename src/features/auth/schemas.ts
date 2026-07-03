import { z } from "zod";

import { requiredEmail, requiredSecret, requiredString } from "@/lib/validation";

export const loginFormSchema = z.object({
  workspace: requiredString("Workspace"),
  email: requiredEmail("Email"),
  password: requiredSecret("Password"),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;

export const authUserSchema = z.object({
  id: z.string(),
  email: z.string(),
  createdAt: z.string().optional(),
});

export const tenantSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
});

export const tokensSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

export const authResultSchema = z.object({
  user: authUserSchema,
  tenant: tenantSchema,
  tokens: tokensSchema,
});

export type AuthUser = z.infer<typeof authUserSchema>;
export type Tenant = z.infer<typeof tenantSchema>;
export type Tokens = z.infer<typeof tokensSchema>;
export type AuthResult = z.infer<typeof authResultSchema>;
