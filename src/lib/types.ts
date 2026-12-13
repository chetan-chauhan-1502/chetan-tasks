export const TASK_TYPES = ["Task", "Bug"] as const;
export const TASK_STATUSES = ["New", "In progress", "Complete"] as const;

export type TaskType = (typeof TASK_TYPES)[number];
export type TaskStatus = (typeof TASK_STATUSES)[number];

export interface Task {
  id: string;
  date: string; // YYYY-MM-DD
  type: TaskType;
  title: string;
  description: string;
  estimatedHours: number;
  completedHours: number;
  status: TaskStatus;
}

export type TaskInput = Omit<Task, "id">;
