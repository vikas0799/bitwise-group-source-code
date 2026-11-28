"use client";

import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { UnitLockup } from "@/components/brand/BitwiseLogo";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { contactInfo, leadUnit, sharedUnits } from "@/lib/data";
import { unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

function LeadCard() {
  const unit = leadUnit;
  const theme = unitTheme[unit.slug];

  return (
    <RevealItem as="article" className="card card-hover group grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
      <div className="relative p-7 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <UnitLockup unit={unit} size="md" />
          <span className="rounded-full bg-violet-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            Lead company
          </span>
        </div>
        <h3 className="mt-8 text-3xl font-extrabold sm:text-4xl">{unit.headline}</h3>
        <p className={cn("mt-2 text-sm font-bold uppercase tracking-wider", theme.text)}>{unit.sells}</p>
        <p className="mt-4 max-w-xl text-pretty leading-7 text-slate-600">{unit.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {unit.services.map((service) => (
            <li
              key={service}
              className={cn("rounded-full border px-3 py-1 text-xs font-semibold", theme.border, theme.soft, theme.text)}
            >
              {service}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {unit.externalSite ? (
            <AnimatedButton
              href={unit.externalSite.href}
              variant="violet"
              icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
            >
              Visit {unit.externalSite.label}
            </AnimatedButton>
          ) : null}
          <AnimatedButton href={unit.path} variant="secondary">
            About the school
          </AnimatedButton>
        </div>
      </div>
      <div className={cn("relative min-h-72 overflow-hidden", theme.soft)}>
        <Image
          src={unit.image}
          alt="Illustration of a live coding class at Bitwise School"
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    </RevealItem>
  );
}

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
          description="Four companies under one master brand. Bitwise School leads the group; our software, media and data teams share this site and one inbox."
        />

        <Reveal className="mt-14 grid gap-6">
          <LeadCard />

          <div className="grid gap-6 md:grid-cols-3">
            {sharedUnits.map((unit) => {
              const theme = unitTheme[unit.slug];
              return (
                <RevealItem key={unit.slug} as="article" className="card card-hover group flex flex-col overflow-hidden">
                  <Link href={unit.path} className="flex h-full flex-col" aria-label={`${unit.name}: ${unit.sells}`}>
                    <div className={cn("relative aspect-[16/10] overflow-hidden", theme.soft)}>
                      <Image
                        src={unit.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <UnitLockup unit={unit} size="sm" />
                      <p className={cn("mt-5 text-xs font-bold uppercase tracking-wider", theme.text)}>
                        {unit.sells}
                      </p>
                      <h3 className="mt-2 text-xl font-bold">{unit.headline}</h3>
                      <ul className="mt-4 grid gap-2">
                        {unit.services.slice(0, 4).map((service) => (
                          <li key={service} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className={cn("mt-0.5 size-4 shrink-0", theme.text)} aria-hidden="true" />
                            {service}
                          </li>
                        ))}
                      </ul>
                      <span
                        className={cn(
                          "mt-auto inline-flex items-center gap-1 pt-6 text-sm font-bold",
                          theme.text
                        )}
                      >
                        Explore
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
          </div>

          <RevealItem className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/70 px-5 py-4 text-sm text-slate-600 sm:flex-row sm:items-center">
            <Mail className="size-5 shrink-0 text-blue-600" aria-hidden="true" />
            <p>
              Software, media and data enquiries all go to one inbox:{" "}
              <a href={`mailto:${contactInfo.email}`} className="font-semibold text-blue-700 underline-offset-4 hover:underline">
                {contactInfo.email}
              </a>
            </p>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
