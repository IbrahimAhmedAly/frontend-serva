export const AUTH_COOKIE_NAME = "serva-auth";

const MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

export function setAuthCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIE_NAME}=1; path=/; max-age=${MAX_AGE_SECONDS}; samesite=lax`;
}

export function clearAuthCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
}
