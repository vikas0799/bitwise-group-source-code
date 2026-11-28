"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <p className={cn("eyebrow", tone === "dark" && "border-white/15 bg-white/5 text-blue-300")}>
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-5 text-balance text-3xl font-bold leading-[1.1] md:text-5xl",
          tone === "dark" && "text-white"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-pretty text-base leading-8 md:text-lg",
            tone === "light" ? "text-slate-600" : "text-slate-300"
          )}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
