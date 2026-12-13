"use client";

import { AuthProvider } from "@/lib/auth";
import { TasksProvider } from "@/lib/tasks-store";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <TasksProvider>
        {children}
        <Toaster position="bottom-center" />
      </TasksProvider>
    </AuthProvider>
  );
}
