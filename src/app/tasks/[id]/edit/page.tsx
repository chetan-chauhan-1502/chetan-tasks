"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { TaskForm } from "@/components/task-form";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { useTasks } from "@/lib/tasks-store";

export default function EditTaskPage() {
  const { id } = useParams<{ id: string }>();
  const { user, ready } = useRequireAuth();
  const { tasks, ready: tasksReady } = useTasks();

  if (!ready || !tasksReady || !user) return null;

  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border bg-card p-8 text-center shadow-soft">
        <h1 className="mb-1 text-xl font-extrabold">Task not found</h1>
        <p className="mb-5 text-sm text-muted-foreground">It may have been deleted.</p>
        <Button asChild>
          <Link href="/">Back to list</Link>
        </Button>
      </div>
    );
  }

  return <TaskForm task={task} />;
}
