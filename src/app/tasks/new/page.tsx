"use client";

import { TaskForm } from "@/components/task-form";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { useTasks } from "@/lib/tasks-store";

export default function NewTaskPage() {
  const { user, ready } = useRequireAuth();
  const { ready: tasksReady } = useTasks();

  if (!ready || !tasksReady || !user) return null;
  return <TaskForm />;
}
