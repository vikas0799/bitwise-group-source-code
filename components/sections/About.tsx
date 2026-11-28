"use client";

import { motion } from "framer-motion";
import { Compass, Rocket, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import { BitwiseLogo } from "@/components/brand/BitwiseLogo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { units } from "@/lib/data";
import { unitIcon, unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

const values = [
  {
    title: "Mission",
    description:
      "Help ambitious organizations scale with reliable technology, sharper operations, stronger brands and market-ready talent.",
    Icon: Target
  },
  {
    title: "Vision",
    description:
      "Become a trusted innovation group that connects product, data, growth and education across the digital economy.",
    Icon: Compass
  },
  {
    title: "Growth Mindset",
    description:
      "Build repeatable systems, measure what matters and keep improving through every release, campaign and cohort.",
    Icon: TrendingUp
  },
  {
    title: "Innovation Culture",
    description:
      "Combine enterprise discipline with startup speed so ideas move from strategy to shipped outcomes.",
    Icon: Rocket
  }
] as const;

function GroupStructure() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
      className="card mt-10 p-6"
    >
      <BitwiseLogo />
      <ul className="mt-5 grid gap-2 border-l-2 border-dashed border-blue-200 pl-5">
        {units.map((unit) => {
          const Icon = unitIcon[unit.slug];
          return (
            <li key={unit.slug}>
              <Link
                href={unit.path}
                className="group flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-slate-50"
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white",
                    unitTheme[unit.slug].gradient
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-ink group-hover:text-blue-700">{unit.name}</span>
                {unit.lead ? (
                  <span className="ml-auto rounded-full bg-violet-100 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-violet-700">
                    Lead
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section scroll-mt-20">
      <div className="container-elite grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <SectionTitle
            align="left"
            eyebrow="About the group"
            title="A multi-domain innovation company built for modern business velocity."
            description="Bitwise Ventures Group helps businesses scale through technology, data, marketing and education. The group philosophy is simple: Innovate. Transform. Grow Together."
          />
          <GroupStructure />
        </div>

        <Reveal className="grid gap-5 sm:grid-cols-2">
          {values.map(({ title, description, Icon }, index) => (
            <RevealItem key={title} className={cn("card card-hover p-7", index % 2 === 1 && "sm:mt-10")}>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
