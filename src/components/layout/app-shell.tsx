"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { LogoMark } from "@/components/common/logo-mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu } from "@/components/layout/user-menu";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/practice", label: "Practice" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-[100svh] bg-background">
      <div className="mx-auto flex w-full max-w-7xl gap-0 px-4 py-4 md:gap-6 md:px-6 md:py-6">
        <aside className="hidden w-64 shrink-0 md:block">
          <div className="rounded-[var(--radius-lg)] border bg-card p-4 shadow-sm">
            <Link href="/" className="flex items-center gap-3">
              <LogoMark />
              <div className="leading-tight">
                <div className="font-semibold tracking-tight">Vietolan</div>
                <div className="text-xs text-muted-foreground">
                  AI writing practice
                </div>
              </div>
            </Link>
            <Separator className="my-4" />
            <nav className="grid gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-[calc(var(--radius-lg)-6px)] px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                      active && "bg-accent text-accent-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <Separator className="my-4" />
            <div className="flex items-center justify-between">
              <ThemeToggle />
              <UserMenu />
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <header className="flex items-center justify-between rounded-[var(--radius-lg)] border bg-card px-4 py-3 shadow-sm md:px-5">
            <div className="flex items-center gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open menu"
                  >
                    <Menu />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-xs">
                  <DialogHeader>
                    <DialogTitle>Menu</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-1">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-[calc(var(--radius-lg)-6px)] px-3 py-2 text-sm hover:bg-accent"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>

              <div className="font-semibold tracking-tight">AI Practice</div>
              <div className="hidden text-sm text-muted-foreground sm:block">
                Duolingo vibes. Grammarly brains.
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle className="hidden sm:inline-flex" />
              <UserMenu />
            </div>
          </header>

          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
    </div>
  );
}

