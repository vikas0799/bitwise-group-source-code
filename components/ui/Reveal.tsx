"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.2, 0.7, 0.2, 1] as const;

export const revealContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } }
};

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } }
};

/** Staggered scroll reveal. Children should be <RevealItem>. */
export function Reveal({
  children,
  className,
  as = "div"
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
}) {
  const Component = as === "ul" ? motion.ul : motion.div;
  return (
    <Component
      className={className}
      variants={revealContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
  as = "div"
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Component = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  return (
    <Component className={className} variants={revealItem}>
      {children}
    </Component>
  );
}
