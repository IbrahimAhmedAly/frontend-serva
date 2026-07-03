import { env } from "@/lib/env";

export const siteConfig = {
  name: "Serva",
  description: "Multi-tenant task board — To Do, In Progress, Done.",
  url: env.NEXT_PUBLIC_APP_URL,
} as const;

export type SiteConfig = typeof siteConfig;
