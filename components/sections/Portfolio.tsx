"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import AnimatedButton from "@/components/ui/AnimatedButton";
import SectionTitle from "@/components/ui/SectionTitle";
import { getUnit, portfolioItems, units, type UnitSlug } from "@/lib/data";
import { unitIcon, unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

type Filter = "all" | UnitSlug;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  ...units.map((unit) => ({ id: unit.slug, label: unit.shortName }))
];

const ease = [0.2, 0.7, 0.2, 1] as const;

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all");
  const items = filter === "all" ? portfolioItems : portfolioItems.filter((item) => item.unit === filter);

  return (
    <section id="portfolio" className="section scroll-mt-20">
      <div className="container-elite">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            align="left"
            eyebrow="Our work"
            title="Work that shows what we do."
            description="Two projects from each Bitwise company: one live platform and sample projects that show what each team builds."
            className="max-w-2xl"
          />
          <AnimatedButton href="#contact" variant="secondary" className="self-start lg:self-auto">
            Discuss a project
          </AnimatedButton>
        </div>

        {/* filters */}
        <div
          role="group"
          aria-label="Filter work by company"
          className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={cn(
                  "relative shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300",
                  active ? "border-transparent text-white" : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-ink"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="work-filter-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{item.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease }}
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item, index) => {
              const unit = getUnit(item.unit)!;
              const theme = unitTheme[item.unit];
              const Icon = unitIcon[item.unit];
              const isLive = item.status === "live";
              const href = item.href ?? unit.path;
              const external = Boolean(item.href);

              return (
                <motion.article
                  key={item.title}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, delay: index * 0.04, ease }}
                  className="card card-hover group flex flex-col overflow-hidden"
                >
                  <Link
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex h-full flex-col"
                  >
                    <div className={cn("relative aspect-[16/10] overflow-hidden", theme.soft)}>
                      <Image
                        src={item.image}
                        alt={`${item.title} illustration`}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span
                        className={cn(
                          "absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[0.7rem] font-bold shadow-sm backdrop-blur",
                          theme.text
                        )}
                      >
                        <Icon className="size-3.5" aria-hidden="true" />
                        {unit.shortName}
                      </span>
                      <span
                        className={cn(
                          "absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-bold shadow-sm",
                          isLive ? "bg-emerald-500 text-white" : "bg-ink/80 text-white backdrop-blur"
                        )}
                      >
                        {isLive ? <span className="size-1.5 animate-pulse rounded-full bg-white" /> : null}
                        {isLive ? "Live" : "Sample project"}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold leading-snug text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className={cn("rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold", theme.border, theme.soft, theme.text)}
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <span className={cn("mt-auto inline-flex items-center gap-1 pt-5 text-sm font-bold", theme.text)}>
                        {external ? `Visit ${item.href?.replace(/^https?:\/\/(www\.)?/, "")}` : `View ${unit.shortName}`}
                        <ArrowUpRight
                          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
