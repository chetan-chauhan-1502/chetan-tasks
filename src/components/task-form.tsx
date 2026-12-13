"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useTasks } from "@/lib/tasks-store";
import { TASK_STATUSES, TASK_TYPES, type Task, type TaskStatus, type TaskType } from "@/lib/types";
import { todayISO } from "@/lib/utils";

export function TaskForm({ task }: { task?: Task }) {
  const router = useRouter();
  const { addTask, updateTask } = useTasks();

  const [date, setDate] = useState(task?.date ?? todayISO());
  const [type, setType] = useState<TaskType>(task?.type ?? "Task");
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [estimated, setEstimated] = useState(task ? String(task.estimatedHours) : "");
  const [completed, setCompleted] = useState(task ? String(task.completedHours) : "");
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "New");
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const est = parseFloat(estimated) || 0;
    const done = parseFloat(completed) || 0;

    if (!date) return setError("Pick a date.");
    if (!title.trim()) return setError("Enter a task title.");
    if (est < 0 || done < 0) return setError("Hours cannot be negative.");

    const input = {
      date,
      type,
      title: title.trim(),
      description: description.trim(),
      estimatedHours: est,
      completedHours: done,
      status,
    };

    if (task) {
      updateTask(task.id, input);
      toast.success("Task saved");
    } else {
      addTask(input);
      toast.success("Task added");
    }
    router.push("/");
  }

  return (
    <Card className="mx-auto max-w-[680px] animate-rise">
      <CardHeader className="p-5 pb-2 sm:p-8 sm:pb-2">
        <CardTitle>{task ? "Edit task" : "Add task"}</CardTitle>
        <CardDescription>Fill in the details and save.</CardDescription>
      </CardHeader>
      <CardContent className="p-5 pt-3 sm:p-8 sm:pt-4">
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Task or bug</Label>
              <ToggleGroup type="single" value={type} onValueChange={(v) => v && setType(v as TaskType)} aria-label="Task or bug">
                {TASK_TYPES.map((t) => (
                  <ToggleGroupItem key={t} value={t}>
                    {t}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="title">Task title</Label>
            <Input id="title" maxLength={80} placeholder="e.g. Fix login page error" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Task description</Label>
            <Textarea id="description" maxLength={400} placeholder="What needs to be done?" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="estimated">Estimated hours</Label>
              <Input id="estimated" type="number" min="0" step="0.5" placeholder="0" value={estimated} onChange={(e) => setEstimated(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="completed">Completed hours</Label>
              <Input id="completed" type="number" min="0" step="0.5" placeholder="0" value={completed} onChange={(e) => setCompleted(e.target.value)} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Status</Label>
            <ToggleGroup type="single" value={status} onValueChange={(v) => v && setStatus(v as TaskStatus)} aria-label="Status">
              {TASK_STATUSES.map((s) => (
                <ToggleGroupItem key={s} value={s}>
                  {s}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <p role="alert" className="min-h-[18px] text-[13px] font-bold">
            {error}
          </p>

          <div className="flex flex-wrap gap-2.5">
            <Button type="submit">{task ? "Save changes" : "Save task"}</Button>
            <Button type="button" variant="outline" asChild>
              <Link href="/">Cancel</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
