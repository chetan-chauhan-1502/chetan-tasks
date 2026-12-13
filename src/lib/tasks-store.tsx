"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Task, TaskInput } from "./types";
import { seedTasks } from "./seed";

const KEY = "chetan-tasks-nextjs-v1";

interface TasksContextValue {
  tasks: Task[];
  ready: boolean;
  addTask: (input: TaskInput) => void;
  updateTask: (id: string, input: TaskInput) => void;
  deleteTask: (id: string) => void;
}

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let initial = seedTasks;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) initial = parsed as Task[];
      }
    } catch {
      /* use seed data */
    }
    setTasks(initial);
    setReady(true);
  }, []);

  const persist = useCallback((next: Task[]) => {
    setTasks(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const addTask = useCallback(
    (input: TaskInput) => persist([...tasks, { ...input, id: crypto.randomUUID() }]),
    [tasks, persist],
  );
  const updateTask = useCallback(
    (id: string, input: TaskInput) =>
      persist(tasks.map((t) => (t.id === id ? { ...input, id } : t))),
    [tasks, persist],
  );
  const deleteTask = useCallback(
    (id: string) => persist(tasks.filter((t) => t.id !== id)),
    [tasks, persist],
  );

  const value = useMemo(
    () => ({ tasks, ready, addTask, updateTask, deleteTask }),
    [tasks, ready, addTask, updateTask, deleteTask],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used inside TasksProvider");
  return ctx;
}
