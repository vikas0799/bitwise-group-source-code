"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type AnimatedButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "violet" | "secondary" | "ghost" | "light";
  className?: string;
  icon?: ReactNode;
  ariaLabel?: string;
  type?: "button" | "submit";
  external?: boolean;
};

const baseClasses =
  "group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-[background-color,border-color,color,box-shadow] duration-300";

const variants = {
  primary:
    "bg-blue-600 text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.65)] hover:bg-blue-700 hover:shadow-[0_12px_32px_-10px_rgba(37,99,235,0.8)]",
  secondary:
    "border border-slate-300 bg-white text-ink hover:border-blue-400 hover:text-blue-700",
  violet:
    "bg-violet-600 text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.6)] hover:bg-violet-700 hover:shadow-[0_12px_32px_-10px_rgba(124,58,237,0.75)]",
  ghost: "text-blue-700 hover:bg-blue-50 hover:text-blue-900",
  light: "bg-white text-ink shadow-lg hover:bg-blue-50"
} as const;

const motionProps = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
  transition: { type: "spring", stiffness: 400, damping: 22 }
} as const;

export default function AnimatedButton({
  children,
  href,
  variant = "primary",
  className,
  icon,
  ariaLabel,
  type = "button",
  external
}: AnimatedButtonProps) {
  const content = (
    <>
      {variant === "primary" || variant === "violet" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-[left,opacity] duration-700 ease-out group-hover:left-full group-hover:opacity-100"
        />
      ) : null}
      <span className="relative">{children}</span>
      <span className="relative flex size-4 items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
        {icon ?? <ArrowRight className="size-4" aria-hidden="true" />}
      </span>
    </>
  );

  const classes = cn(baseClasses, variants[variant], className);

  if (href) {
    const isExternal = external ?? /^https?:\/\//.test(href);
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={classes}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} aria-label={ariaLabel} className={classes} {...motionProps}>
      {content}
    </motion.button>
  );
}
