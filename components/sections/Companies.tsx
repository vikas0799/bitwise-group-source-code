"use client";

import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { UnitLockup } from "@/components/brand/BitwiseLogo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { contactInfo, units } from "@/lib/data";
import { unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

/** All four companies get the same card: no company is featured. */
export default function Companies() {
  return (
    <section id="companies" className="section section-tint scroll-mt-20">
      <div className="container-elite">
        <SectionTitle
          eyebrow="Our companies"
          title={
            <>
              One vision. <span className="text-gradient">Four powers.</span>
            </>
          }
          description="Four companies under one master brand, each with its own team and services."
        />

        <Reveal className="mt-14 grid gap-6 md:grid-cols-2">
          {units.map((unit) => {
            const theme = unitTheme[unit.slug];
            return (
              <RevealItem key={unit.slug} as="article" className="card card-hover group flex flex-col overflow-hidden">
                <Link href={unit.path} className="flex h-full flex-col" aria-label={`${unit.name}: ${unit.sells}`}>
                  <div className={cn("relative aspect-[16/9] overflow-hidden", theme.soft)}>
                    <Image
                      src={unit.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <UnitLockup unit={unit} size="md" />
                    <p className={cn("mt-6 text-xs font-bold uppercase tracking-wider", theme.text)}>
                      {unit.sells}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold">{unit.headline}</h3>
                    <p className="mt-3 text-pretty text-sm leading-7 text-slate-600">{unit.description}</p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {unit.services.slice(0, 6).map((service) => (
                        <li key={service} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle2 className={cn("mt-0.5 size-4 shrink-0", theme.text)} aria-hidden="true" />
                          {service}
                        </li>
                      ))}
                    </ul>
                    <span className={cn("mt-auto inline-flex items-center gap-1 pt-7 text-sm font-bold", theme.text)}>
                      Explore {unit.shortName}
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </RevealItem>
            );
          })}
        </Reveal>

        <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/70 px-5 py-4 text-sm text-slate-600 sm:flex-row sm:items-center">
          <Mail className="size-5 shrink-0 text-blue-600" aria-hidden="true" />
          <p>
            One inbox for all four companies:{" "}
            <a href={`mailto:${contactInfo.email}`} className="font-semibold text-blue-700 underline-offset-4 hover:underline">
              {contactInfo.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
