"use client";

import * as React from "react";
import { Provider as ReduxProvider } from "react-redux";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

import { AuthHydrator } from "@/components/auth/auth-hydrator";
import { store } from "@/store/store";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReduxProvider store={store}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <AuthHydrator />
        {children}
        <Toaster richColors position="top-right" />
      </ThemeProvider>
    </ReduxProvider>
  );
}
