"use client";

import { Logo } from "@/components/brand/logo";
import { LoadingButton } from "@/components/common/loading-button";
import { FormError } from "@/components/form/form-error";
import { TextField } from "@/components/form/text-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { siteConfig } from "@/config/site";
import { useZodForm } from "@/hooks/use-zod-form";
import { getErrorMessage } from "@/lib/api-client";

import { useLogin } from "../api/use-login";
import { loginFormSchema } from "../schemas";

const DEMO_ACCOUNTS = [
  { label: "Acme Inc", workspace: "acme", email: "user@acme.com" },
  { label: "Globex Corp", workspace: "globex", email: "user@globex.com" },
] as const;
const DEMO_PASSWORD = "Password123!";

export function LoginForm() {
  const login = useLogin();
  const form = useZodForm(loginFormSchema, {
    defaultValues: { workspace: "", email: "", password: "" },
  });

  const errorMessage = login.isError ? getErrorMessage(login.error) : null;

  const fillDemo = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    form.clearErrors();
    login.reset();
    form.reset({
      workspace: account.workspace,
      email: account.email,
      password: DEMO_PASSWORD,
    });
  };

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="items-center text-center">
        <Logo className="mb-1" />
        <CardTitle className="typo-title">Sign in to {siteConfig.name}</CardTitle>
        <CardDescription>
          Enter your workspace and credentials to continue.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit((values) => login.mutate(values))}
            noValidate
            className="grid gap-4"
          >
            <FormError message={errorMessage} />

            <TextField
              control={form.control}
              name="workspace"
              label="Workspace"
              placeholder="acme"
              autoComplete="organization"
              autoCapitalize="none"
              spellCheck={false}
            />
            <TextField
              control={form.control}
              name="email"
              label="Email"
              type="email"
              inputMode="email"
              placeholder="you@company.com"
              autoComplete="email"
            />
            <TextField
              control={form.control}
              name="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
            />

            <LoadingButton type="submit" className="mt-1" loading={login.isPending}>
              Sign in
            </LoadingButton>
          </form>
        </Form>
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-2">
        <p className="typo-caption text-muted-foreground text-center">
          Demo workspaces — click to fill
        </p>
        <div className="grid grid-cols-2 gap-2">
          {DEMO_ACCOUNTS.map((account) => (
            <Button
              key={account.workspace}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fillDemo(account)}
            >
              {account.label}
            </Button>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
