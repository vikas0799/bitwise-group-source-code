"use client";

import { useId } from "react";
import { groupCompanyLine, type Unit } from "@/lib/data";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

/**
 * The one master Bitwise mark: a circuit-trace "b".
 * Every company uses this same mark; never draw a per-company variant.
 */
export function BitwiseMark({ className, title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  const gradient = `bw-grad-${id}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={gradient} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60a5fa" />
          <stop offset="0.55" stopColor="#2563eb" />
          <stop offset="1" stopColor="#1e40af" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradient})`} strokeLinecap="round" strokeLinejoin="round">
        {/* stem traces with terminals */}
        <circle cx="18" cy="5.5" r="3" strokeWidth="2.4" />
        <path d="M18 8.5V39" strokeWidth="4.5" />
        <circle cx="7.5" cy="13" r="2.6" strokeWidth="2.2" />
        <path d="M7.5 15.6V39a23.5 23.5 0 0 0 23.5 23.5" strokeWidth="2.6" />
        <circle cx="27.5" cy="16" r="2.4" strokeWidth="2.2" />
        <path d="M27.5 18.4V25" strokeWidth="2.6" />
        {/* bowl */}
        <circle cx="31" cy="39" r="12" strokeWidth="6.5" />
        <circle cx="31" cy="39" r="4" strokeWidth="2" opacity="0.7" />
        {/* circuit traces */}
        <path d="M43 30.5l4.5-4.5H55" strokeWidth="2.2" />
        <path d="M46 36.5h9" strokeWidth="2.2" />
        <path d="M46 42.5h4l3.5 3.5H55" strokeWidth="2.2" />
        <path d="M41.5 50l3.5 4h5" strokeWidth="2.2" />
      </g>
      <g fill={`url(#${gradient})`}>
        <rect x="55" y="24" width="4.5" height="4.5" rx="1" />
        <rect x="55" y="34.25" width="4.5" height="4.5" rx="1" />
        <rect x="55" y="43.75" width="4.5" height="4.5" rx="1" />
        <rect x="50" y="51.75" width="4.5" height="4.5" rx="1" />
      </g>
    </svg>
  );
}

/** Master logo for the group: mark, "Bitwise" wordmark and "Ventures Group". */
export function BitwiseLogo({
  tone = "light",
  className,
  markClassName = "size-10"
}: {
  tone?: Tone;
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      <BitwiseMark className={markClassName} />
      <span className="min-w-0 leading-none">
        <span
          className={cn(
            "block font-display text-[1.35rem] font-extrabold tracking-tight",
            tone === "light" ? "text-ink" : "text-white"
          )}
        >
          <span className={tone === "light" ? "text-blue-700" : "text-blue-400"}>Bit</span>wise
        </span>
        <span
          className={cn(
            "mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.28em]",
            tone === "light" ? "text-blue-600" : "text-blue-300"
          )}
        >
          Ventures Group
        </span>
      </span>
    </span>
  );
}

/**
 * Company lockup: the master mark beside the company name and
 * "A Bitwise Ventures Group company". Required on every company site and card.
 */
export function UnitLockup({
  unit,
  tone = "light",
  size = "md",
  className,
  as: Tag = "span"
}: {
  unit: Pick<Unit, "name">;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  className?: string;
  as?: "span" | "div";
}) {
  const mark = { sm: "size-8", md: "size-10", lg: "size-14" }[size];
  const name = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl sm:text-2xl"
  }[size];

  return (
    <Tag className={cn("inline-flex min-w-0 items-center gap-3", className)}>
      <BitwiseMark className={mark} />
      <span className="min-w-0">
        <span
          className={cn(
            "block font-display font-bold leading-tight",
            name,
            tone === "light" ? "text-ink" : "text-white"
          )}
        >
          {unit.name}
        </span>
        <span
          className={cn(
            "mt-0.5 block text-[0.68rem] font-semibold uppercase tracking-[0.08em]",
            tone === "light" ? "text-slate-500" : "text-blue-200/80"
          )}
        >
          {groupCompanyLine}
        </span>
      </span>
    </Tag>
  );
}
