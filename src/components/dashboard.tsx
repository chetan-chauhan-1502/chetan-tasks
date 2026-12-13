"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { TaskList } from "@/components/task-list";
import { DeleteTaskDialog } from "@/components/delete-task-dialog";
import { useAuth } from "@/lib/auth";
import { useTasks } from "@/lib/tasks-store";
import type { Task } from "@/lib/types";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "New", label: "New" },
  { value: "In progress", label: "In progress" },
  { value: "Complete", label: "Complete" },
];

export function Dashboard() {
  const { tasks, ready, deleteTask } = useTasks();
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");
  const [deleting, setDeleting] = useState<Task | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks
      .filter(
        (t) =>
          (!q || `${t.title} ${t.description}`.toLowerCase().includes(q)) &&
          (status === "all" || t.status === status) &&
          (type === "all" || t.type === type),
      )
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }, [tasks, query, status, type]);

  if (!ready) {
    return <div className="h-72 animate-pulse rounded-[26px] bg-muted" aria-label="Loading tasks" />;
  }

  const countFor = (v: string) => (v === "all" ? tasks.length : tasks.filter((t) => t.status === v).length);

  return (
    <div className="animate-rise">
      <Hero />
      <Stats />

      <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search tasks"
            aria-label="Search tasks"
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <ToggleGroup
          type="single"
          value={status}
          onValueChange={(v) => v && setStatus(v)}
          aria-label="Filter by status"
          className="order-3 w-full overflow-x-auto border-0 bg-transparent p-0 lg:order-none lg:w-auto"
        >
          {FILTERS.map((f) => (
            <ToggleGroupItem
              key={f.value}
              value={f.value}
              className="flex-none rounded-full border bg-card px-3.5 py-2 text-[13.5px] data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background data-[state=on]:shadow-none"
            >
              {f.label}
              <em className="ml-1 not-italic opacity-70">{countFor(f.value)}</em>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-[150px]" aria-label="Filter by type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Task and bug</SelectItem>
            <SelectItem value="Task">Task</SelectItem>
            <SelectItem value="Bug">Bug</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {visible.length > 0 ? (
        <TaskList key={`${status}-${type}`} tasks={visible} canEdit={!!user} onDelete={setDeleting} />
      ) : (
        <div className="rounded-[20px] border bg-card px-5 py-12 text-center text-muted-foreground">
          {tasks.length ? "No tasks match your search. Try clearing the filters." : user ? "No tasks yet. Use Add task to create the first one." : "No tasks yet. Login to add one."}
        </div>
      )}

      <DeleteTaskDialog
        task={deleting}
        onCancel={() => setDeleting(null)}
        onConfirm={(t) => {
          deleteTask(t.id);
          setDeleting(null);
          toast("Task deleted");
        }}
      />
    </div>
  );
}
