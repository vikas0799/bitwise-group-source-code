"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import HeroStats from "@/components/HeroStats";
import { BitwiseMark } from "@/components/brand/BitwiseLogo";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { getUnit, type UnitSlug } from "@/lib/data";
import { unitIcon, unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Where each company sits around the master mark, in % of the visual. */
const orbit: { slug: UnitSlug; x: number; y: number }[] = [
  { slug: "school", x: 50, y: 12 },
  { slug: "software", x: 12, y: 50 },
  { slug: "media", x: 88, y: 50 },
  { slug: "analysis", x: 50, y: 88 }
];

function Backdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <div className="blob left-[-10%] top-[-10%] size-[38rem] bg-violet-300 animate-drift" />
      <div className="blob right-[-12%] top-[5%] size-[34rem] bg-blue-300 animate-drift-slow" />
      <div className="blob bottom-[-20%] left-[30%] size-[30rem] bg-emerald-200 animate-drift" />
      <div className="blob bottom-[-10%] right-[5%] size-[22rem] bg-orange-200 opacity-40 animate-drift-slow" />
      <div className="absolute inset-0 bg-grid-lines bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease }}
      className="relative mx-auto aspect-square w-full max-w-[540px]"
    >
      <div className="absolute inset-[14%] rounded-full border border-blue-200/70 bg-radial-lines" />
      <div className="absolute inset-[22%] animate-spin-slow rounded-full border border-dashed border-blue-300/70" />

      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden="true">
        {orbit.map(({ slug, x, y }, index) => (
          <motion.line
            key={slug}
            x1="50"
            y1="50"
            x2={x}
            y2={y}
            stroke="rgba(37,99,235,0.45)"
            strokeWidth="0.35"
            strokeDasharray="1.2 1.2"
            className="animate-dash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 + index * 0.12, ease }}
          />
        ))}
      </svg>

      {/* master mark */}
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-[1.75rem] border-2 border-blue-400/60" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease }}
          className="relative flex flex-col items-center rounded-[1.75rem] border border-white bg-white/90 px-4 py-3 text-center shadow-[0_24px_60px_-24px_rgba(30,64,175,0.45)] backdrop-blur sm:px-5 sm:py-4 xl:px-6 xl:py-5"
        >
          <BitwiseMark className="size-12 sm:size-14 xl:size-16" title="Bitwise master logo" />
          <p className="mt-2 hidden whitespace-nowrap font-display text-sm font-extrabold text-ink sm:block xl:text-base">
            Bitwise Ventures Group
          </p>
          <p className="mt-0.5 hidden text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-blue-600 xl:block">
            One vision · Four powers
          </p>
        </motion.div>
      </div>

      {orbit.map(({ slug, x, y }, index) => {
        const unit = getUnit(slug)!;
        const theme = unitTheme[slug];
        const Icon = unitIcon[slug];
        return (
          <div
            key={slug}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.75 + index * 0.12, ease }}
          >
            <Link
              href={unit.path}
              className={cn(
                "group relative flex w-24 animate-float flex-col items-center rounded-2xl border bg-white/95 px-2 py-3 text-center shadow-card backdrop-blur transition-shadow duration-300 hover:shadow-card-hover sm:w-28 xl:w-36 xl:px-3",
                theme.border
              )}
              style={{ animationDelay: `${index * -1.5}s` }}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 sm:size-11",
                  theme.gradient
                )}
              >
                <Icon className="size-4 sm:size-5" aria-hidden="true" />
              </span>
              <span className="mt-2 block text-xs font-bold leading-tight text-ink sm:text-sm">
                {unit.lead ? "Bitwise School" : unit.shortName}
              </span>
              <span className="mt-1 hidden text-[0.7rem] leading-snug text-slate-500 xl:block">
                {unit.sells}
              </span>
              {unit.lead ? (
                <span className="absolute -top-2.5 right-3 rounded-full bg-violet-600 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-white shadow">
                  Lead
                </span>
              ) : null}
            </Link>
          </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-20 lg:min-h-[100svh] lg:pt-24"
      aria-labelledby="hero-heading"
    >
      <Backdrop />

      <div className="container-elite relative z-10 grid items-center gap-14 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-up">One Vision · Four Powers · Endless Possibilities</p>
          <h1
            id="hero-heading"
            className="mt-6 animate-fade-up text-balance text-4xl font-extrabold leading-[1.05] [animation-delay:80ms] sm:text-5xl md:text-6xl lg:text-[3.4rem] xl:text-[4rem]"
          >
            Transforming businesses through{" "}
            <span className="text-gradient-animated">technology, data &amp; innovation</span>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-pretty text-lg leading-8 text-slate-600 [animation-delay:180ms]">
            Four companies under one Bitwise brand. Learn with Bitwise School, then
            build, market and run your business with our software, media and data teams.
          </p>
          <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <AnimatedButton href="#companies">Explore our companies</AnimatedButton>
            <AnimatedButton href="/school" variant="secondary">
              Visit Bitwise School
            </AnimatedButton>
          </div>
          <div className="mt-10 animate-fade-up [animation-delay:420ms]">
            <HeroStats />
          </div>
        </div>

        <HeroVisual />
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 rounded-full border border-slate-200 bg-white/80 p-3 text-blue-600 shadow-sm backdrop-blur transition-colors hover:text-blue-800 lg:block"
      >
        <ArrowDown className="size-5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
