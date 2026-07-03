"use client";

import { LogOut } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { siteConfig } from "@/config/site";
import { useAuth, useLogout } from "@/features/auth";

function initialOf(email: string | undefined): string {
  return email?.trim().charAt(0).toUpperCase() || "?";
}

export function AppHeader() {
  const { user, tenant } = useAuth();
  const logout = useLogout();

  return (
    <header className="bg-background/80 sticky top-0 z-30 border-b backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4">
        <Logo className="size-8 rounded-lg" />
        <span className="font-semibold">{siteConfig.name}</span>

        {tenant && (
          <Badge variant="secondary" className="ml-1 gap-1.5 font-medium">
            <span className="bg-primary size-1.5 rounded-full" />
            {tenant.name}
          </Badge>
        )}

        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-9 gap-2 px-2">
                <Avatar className="size-7">
                  <AvatarFallback className="typo-caption">
                    {initialOf(user?.email)}
                  </AvatarFallback>
                </Avatar>
                <span className="typo-body hidden max-w-[12rem] truncate sm:inline">
                  {user?.email}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="font-normal">
                <span className="typo-caption text-muted-foreground block">
                  Signed in as
                </span>
                <span className="truncate">{user?.email}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                disabled={logout.isPending}
                onSelect={() => logout.mutate()}
              >
                <LogOut className="size-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
