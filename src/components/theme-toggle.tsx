"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Dark mode on. Switch to light mode" : "Light mode on. Switch to dark mode"}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="relative h-8 w-[58px] shrink-0 rounded-full border bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        className={cn(
          "absolute left-[3px] top-[3px] size-6 rounded-full bg-primary transition-transform [transition-duration:500ms] [transition-timing-function:cubic-bezier(.3,1.4,.5,1)]",
          dark && "translate-x-[26px]",
        )}
      />
      <Sun className={cn("absolute left-2 top-1/2 size-3.5 -translate-y-1/2", dark ? "text-muted-foreground" : "text-white")} />
      <Moon className={cn("absolute right-2 top-1/2 size-3.5 -translate-y-1/2", dark ? "text-white" : "text-muted-foreground")} />
    </button>
  );
}
