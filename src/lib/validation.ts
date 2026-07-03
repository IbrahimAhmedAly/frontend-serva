import { z } from "zod";

export function requiredString(label: string) {
  return z.string().trim().min(1, `${label} is required`);
}

export function requiredEmail(label = "Email") {
  return requiredString(label).pipe(z.email("Enter a valid email"));
}

export function requiredSecret(label = "Password") {
  return z.string().min(1, `${label} is required`);
}
