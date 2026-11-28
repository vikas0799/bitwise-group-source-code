"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { heroStats } from "@/lib/data";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  // Render the real number on the server so it never shows "0" without JS.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function HeroStats() {
  return (
    <div className="grid max-w-md grid-cols-3 gap-3">
      {heroStats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-200 bg-white/80 p-3 shadow-card backdrop-blur sm:p-4"
        >
          <div className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {"value" in stat ? <Counter value={stat.value} suffix={stat.suffix} /> : stat.text}
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
