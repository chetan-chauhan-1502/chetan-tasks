"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useTasks } from "@/lib/tasks-store";
import { useCountUp } from "@/hooks/use-count-up";
import { roundHours } from "@/lib/utils";

const R = 52;
const C = 2 * Math.PI * R;

export function Hero() {
  const { user } = useAuth();
  const { tasks } = useTasks();

  const est = tasks.reduce((s, t) => s + (t.estimatedHours || 0), 0);
  const done = tasks.reduce((s, t) => s + (t.completedHours || 0), 0);
  const pct = est > 0 ? Math.min(100, (done / est) * 100) : 0;

  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(pct));
    return () => cancelAnimationFrame(id);
  }, [pct]);
  const counter = useCountUp(Math.round(pct), 1200);

  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  return (
    <section className="relative mb-4 grid grid-cols-[1fr_auto] items-center gap-5 overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0a1a55] to-[#1d4ed8] p-5 text-white shadow-2xl shadow-primary/30 sm:p-8 dark:from-[#050b24] dark:to-[#1a43b8] max-[520px]:rounded-[22px]">
      <div className="pointer-events-none absolute -top-24 right-[12%] size-64 animate-float rounded-full bg-[#60a5fa] opacity-50 blur-[44px]" />
      <div className="pointer-events-none absolute -bottom-16 left-[30%] size-52 animate-float-slow rounded-full bg-[#2563eb] opacity-50 blur-[44px]" />

      <div className="relative z-10 min-w-0">
        <p className="mb-1.5 font-semibold text-white/80">{user ? `Welcome back, ${user}` : "Plan, track and finish"}</p>
        <h1 className="mb-1.5 text-[clamp(26px,4vw,38px)] font-extrabold leading-[1.1] tracking-tight">Task board</h1>
        <p className="mb-5 text-white/75">
          {today} · {roundHours(done)} of {roundHours(est)} hours done
        </p>
        {user ? (
          <Button variant="white" asChild>
            <Link href="/tasks/new">
              <Plus /> Add task
            </Link>
          </Button>
        ) : (
          <Button variant="white" asChild>
            <Link href="/login">Login to add tasks</Link>
          </Button>
        )}
      </div>

      <div className="relative z-10 aspect-square w-[clamp(92px,16vw,150px)]">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r={R} fill="none" strokeWidth="9" className="stroke-white/20" />
          <circle
            cx="60"
            cy="60"
            r={R}
            fill="none"
            strokeWidth="9"
            strokeLinecap="round"
            className="stroke-white transition-[stroke-dashoffset] [transition-duration:1300ms] [transition-timing-function:cubic-bezier(.2,.7,.2,1)]"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - shown / 100)}
          />
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center leading-[1.1]">
          <b className="text-[clamp(22px,4vw,34px)] font-extrabold">{Math.round(counter)}</b>
          <span className="text-[11.5px] opacity-80">% hours</span>
        </div>
      </div>
    </section>
  );
}
