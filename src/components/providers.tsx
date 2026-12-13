"use client";

import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/lib/auth";
import { TasksProvider } from "@/lib/tasks-store";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AuthProvider>
        <TasksProvider>
          {children}
          <Toaster position="bottom-center" />
        </TasksProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
