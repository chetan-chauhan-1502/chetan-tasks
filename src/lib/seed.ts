import type { Task } from "./types";

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export const seedTasks: Task[] = [
  { id: "s1", date: daysAgo(0), type: "Task", title: "Design landing page mockup", description: "Hero, pricing and contact sections for the new site.", estimatedHours: 8, completedHours: 3, status: "In progress" },
  { id: "s2", date: daysAgo(1), type: "Bug", title: "Login button not working on mobile", description: "Button does not respond on small screens.", estimatedHours: 2, completedHours: 0, status: "New" },
  { id: "s3", date: daysAgo(2), type: "Task", title: "Set up task API endpoints", description: "Create, update and delete routes.", estimatedHours: 12, completedHours: 12, status: "Complete" },
  { id: "s4", date: daysAgo(3), type: "Bug", title: "Wrong date format in report", description: "", estimatedHours: 1.5, completedHours: 1.5, status: "Complete" },
  { id: "s5", date: daysAgo(4), type: "Task", title: "Write project documentation", description: "Setup guide and user manual.", estimatedHours: 5, completedHours: 1, status: "In progress" },
];
