import type { LucideIcon } from "lucide-react";
import { BarChart3, Code2, GraduationCap, Megaphone } from "lucide-react";
import type { UnitSlug } from "@/lib/data";

export const unitIcon: Record<UnitSlug, LucideIcon> = {
  school: GraduationCap,
  media: Megaphone,
  software: Code2,
  analysis: BarChart3
};

/** Accent classes per company. Full class strings so Tailwind keeps them. */
export const unitTheme: Record<
  UnitSlug,
  {
    text: string;
    solid: string;
    soft: string;
    border: string;
    ring: string;
    gradient: string;
    glow: string;
  }
> = {
  school: {
    text: "text-violet-700",
    solid: "bg-violet-600",
    soft: "bg-violet-50",
    border: "border-violet-200",
    ring: "hover:border-violet-400",
    gradient: "from-violet-600 to-fuchsia-500",
    glow: "shadow-violet-500/20"
  },
  media: {
    text: "text-orange-700",
    solid: "bg-orange-600",
    soft: "bg-orange-50",
    border: "border-orange-200",
    ring: "hover:border-orange-400",
    gradient: "from-orange-500 to-rose-500",
    glow: "shadow-orange-500/20"
  },
  software: {
    text: "text-blue-700",
    solid: "bg-blue-600",
    soft: "bg-blue-50",
    border: "border-blue-200",
    ring: "hover:border-blue-400",
    gradient: "from-blue-600 to-cyan-500",
    glow: "shadow-blue-500/20"
  },
  analysis: {
    text: "text-emerald-700",
    solid: "bg-emerald-600",
    soft: "bg-emerald-50",
    border: "border-emerald-200",
    ring: "hover:border-emerald-400",
    gradient: "from-emerald-600 to-teal-500",
    glow: "shadow-emerald-500/20"
  }
};
