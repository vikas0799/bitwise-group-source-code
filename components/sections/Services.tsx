"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { units } from "@/lib/data";
import { unitIcon, unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

/** Every service from every company, in four equal columns. */
export default function Services() {
  return (
    <section id="services" className="section scroll-mt-20">
      <div className="container-elite">
        <SectionTitle
          eyebrow="Services"
          title="Everything we offer"
          description="The full list of services across all four Bitwise companies."
        />

        <Reveal className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {units.map((unit) => {
            const theme = unitTheme[unit.slug];
            const Icon = unitIcon[unit.slug];
            return (
              <RevealItem key={unit.slug} className="card flex flex-col p-6">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md",
                      theme.gradient
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold leading-snug">{unit.name}</h3>
                </div>
                <ul className="mt-5 grid gap-2.5">
                  {unit.services.map((service) => (
                    <li key={service} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                      <Check className={cn("mt-1 size-4 shrink-0", theme.text)} aria-hidden="true" />
                      {service}
                    </li>
                  ))}
                </ul>
                <Link
                  href={unit.path}
                  className={cn("mt-auto inline-flex items-center gap-1 pt-6 text-sm font-bold hover:underline", theme.text)}
                >
                  View {unit.shortName}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
