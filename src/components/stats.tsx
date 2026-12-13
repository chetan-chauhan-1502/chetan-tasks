"use client";

import { useCountUp } from "@/hooks/use-count-up";
import { useTasks } from "@/lib/tasks-store";

function StatTile({ label, value, index }: { label: string; value: number; index: number }) {
  const n = useCountUp(value);
  return (
    <div
      className="animate-rise rounded-[18px] border bg-card px-[18px] py-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent"
      style={{ animationDelay: `${(index + 1) * 60}ms` }}
    >
      <span className="text-[13px] font-semibold text-muted-foreground">{label}</span>
      <b className="block text-[clamp(26px,4vw,34px)] font-extrabold leading-[1.15] tracking-tight">{Math.round(n)}</b>
    </div>
  );
}

export function Stats() {
  const { tasks } = useTasks();
  const count = (s: string) => tasks.filter((t) => t.status === s).length;
  const items = [
    ["Total items", tasks.length],
    ["New", count("New")],
    ["In progress", count("In progress")],
    ["Complete", count("Complete")],
  ] as const;

  return (
    <div className="mb-[18px] grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map(([label, value], i) => (
        <StatTile key={label} label={label} value={value} index={i} />
      ))}
    </div>
  );
}
