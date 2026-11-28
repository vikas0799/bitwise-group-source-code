import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
};

/** Plain white card. Hover lift is CSS so it never inherits a parent's reveal delay. */
export default function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div className={cn("card group overflow-hidden", hover && "card-hover", className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </div>
  );
}
