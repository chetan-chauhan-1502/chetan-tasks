"use client";

import { useEffect, useState } from "react";

export function InitialLoader() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 1100;
    const closeTimer = window.setTimeout(() => setClosing(true), delay);
    const removeTimer = window.setTimeout(() => setVisible(false), delay + 350);

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Chetan Tasks"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white text-neutral-500 transition-opacity duration-300 ${
        closing ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-8">
        <p className="loader-brand font-serif text-4xl font-semibold italic tracking-wide sm:text-5xl">
          Chetan Tasks
        </p>
        <div
          role="progressbar"
          aria-label="Loading"
          className="h-[3px] w-56 overflow-hidden rounded-full bg-slate-200"
        >
          <span aria-hidden="true" className="loader-progress block h-full w-[18%] rounded-full bg-blue-600" />
        </div>
      </div>
    </div>
  );
}
