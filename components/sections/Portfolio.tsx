"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { getUnit, portfolioItems } from "@/lib/data";
import { unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

export default function Portfolio() {
  return (
    <section id="portfolio" className="section scroll-mt-20">
      <div className="container-elite">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            align="left"
            eyebrow="Work"
            title="Systems designed for real operating environments."
            description="What is live today, and concept builds that show what each company can deliver."
            className="max-w-2xl"
          />
          <AnimatedButton href="#contact" variant="secondary" className="self-start lg:self-auto">
            Discuss a build
          </AnimatedButton>
        </div>

        <Reveal className="mt-14 grid gap-6 lg:grid-cols-2">
          {portfolioItems.map((item) => {
            const unit = getUnit(item.unit)!;
            const theme = unitTheme[item.unit];
            const isLive = Boolean(item.href);
            const Wrapper = item.href ? "a" : "div";
            return (
              <RevealItem key={item.title} as="article" className="card card-hover group overflow-hidden">
                <Wrapper
                  {...(item.href ? { href: item.href, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                    <Image
                      src={item.image}
                      alt={`${item.title} preview`}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                      <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-ink shadow-sm">
                        {unit.lead ? unit.name : unit.shortName}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm",
                          isLive ? "bg-emerald-500 text-white" : "bg-white/15 text-white ring-1 ring-white/30 backdrop-blur"
                        )}
                      >
                        {isLive ? <span className="size-1.5 animate-pulse rounded-full bg-white" /> : null}
                        {item.result}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-5">
                      <h3 className="text-2xl font-bold">{item.title}</h3>
                      <ArrowUpRight
                        className={cn(
                          "mt-1 size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1",
                          theme.text
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className={cn("rounded-full border px-3 py-1 text-xs font-semibold", theme.border, theme.soft, theme.text)}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Wrapper>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
