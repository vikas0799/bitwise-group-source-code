"use client";

import { ArrowUpRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BitwiseMark, UnitLockup } from "@/components/brand/BitwiseLogo";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { contactInfo, groupCompanyLine, unitMailto, units, type Unit } from "@/lib/data";
import { unitIcon, unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

const blobColors: Record<Unit["slug"], [string, string]> = {
  school: ["bg-violet-300", "bg-fuchsia-200"],
  media: ["bg-orange-200", "bg-rose-200"],
  software: ["bg-blue-300", "bg-cyan-200"],
  analysis: ["bg-emerald-200", "bg-teal-200"]
};

function stepsFor(unit: Unit) {
  if (unit.slug === "school") {
    return [
      { title: "Pick a course", body: "Choose DSA, Full Stack, C++, Java or Python, live or recorded." },
      { title: "Learn and practise", body: "Live classes with recordings, real problems and code reviews." },
      { title: "Get placement help", body: "Internship support, interview practice and hiring connections." }
    ];
  }
  return [
    { title: "Tell us the goal", body: "One short call or message about what you need and by when." },
    { title: "Get a clear plan", body: "A written scope with a fixed price, before any work starts." },
    { title: "We deliver and support", body: "Regular updates, a clean handover and help after launch." }
  ];
}

export default function UnitPage({ unit }: { unit: Unit }) {
  const theme = unitTheme[unit.slug];
  const Icon = unitIcon[unit.slug];
  const [blobA, blobB] = blobColors[unit.slug];
  const siblings = units.filter((item) => item.slug !== unit.slug);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-36">
        <div className="hero-backdrop" aria-hidden="true">
          <div className={cn("blob -left-24 -top-24 size-[32rem] animate-drift", blobA)} />
          <div className={cn("blob -right-24 top-10 size-[28rem] animate-drift-slow", blobB)} />
          <div className="absolute inset-0 bg-grid-lines bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_15%,transparent_70%)]" />
        </div>

        <div className="container-elite relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            {/* brand rule: the company line sits beside the master logo */}
            <div className="flex animate-fade-up flex-wrap items-center gap-3">
              <BitwiseMark className="size-10" />
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
                {groupCompanyLine}
              </span>
            </div>
            <h1 className="mt-6 animate-fade-up text-balance text-4xl font-extrabold leading-[1.08] [animation-delay:80ms] sm:text-5xl lg:text-[3.25rem]">
              {unit.name}
            </h1>
            <p className={cn("mt-4 animate-fade-up text-xl font-semibold [animation-delay:140ms] sm:text-2xl", theme.text)}>
              {unit.headline}
            </p>
            <p
              className={cn(
                "mt-5 inline-flex animate-fade-up items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider [animation-delay:180ms]",
                theme.border,
                theme.soft,
                theme.text
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {unit.sells}
            </p>
            <p className="mt-5 max-w-xl animate-fade-up text-pretty text-lg leading-8 text-slate-600 [animation-delay:220ms]">
              {unit.description}
            </p>
            <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:flex-row">
              <AnimatedButton href={unitMailto(unit)} icon={<Mail className="size-4" aria-hidden="true" />}>
                Email us
              </AnimatedButton>
              <AnimatedButton
                href={contactInfo.whatsappHref}
                variant="secondary"
                icon={<MessageCircle className="size-4" aria-hidden="true" />}
              >
                WhatsApp
              </AnimatedButton>
            </div>
            {unit.externalSite ? (
              <a
                href={unit.externalSite.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-5 inline-flex animate-fade-up items-center gap-1 text-sm font-semibold hover:underline [animation-delay:360ms]",
                  theme.text
                )}
              >
                Also at {unit.externalSite.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="animate-fade-up [animation-delay:200ms]">
            <div className={cn("card relative aspect-[8/5] overflow-hidden shadow-xl", theme.glow)}>
              <Image
                src={unit.image}
                alt={`Illustration for ${unit.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-tint">
        <div className="container-elite">
          <SectionTitle
            eyebrow="What we do"
            title="Services"
            description={unit.tagline}
          />
          <Reveal as="ul" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unit.services.map((service) => (
              <RevealItem
                key={service}
                as="li"
                className="card card-hover group flex items-center gap-4 p-5"
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                    theme.soft,
                    theme.text,
                    "group-hover:text-white",
                    unit.slug === "school" && "group-hover:bg-violet-600",
                    unit.slug === "media" && "group-hover:bg-orange-600",
                    unit.slug === "software" && "group-hover:bg-blue-600",
                    unit.slug === "analysis" && "group-hover:bg-emerald-600"
                  )}
                >
                  <CheckCircle2 className="size-5" aria-hidden="true" />
                </span>
                <span className="font-semibold text-ink">{service}</span>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="container-elite">
          <SectionTitle eyebrow="How it works" title="Three simple steps" />
          <Reveal className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent md:block"
            />
            {stepsFor(unit).map((step, index) => (
              <RevealItem key={step.title} className="relative text-center">
                <span
                  className={cn(
                    "relative mx-auto flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br font-display text-xl font-extrabold text-white shadow-lg",
                    theme.gradient
                  )}
                >
                  {index + 1}
                </span>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-600">{step.body}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Sister companies */}
      <section className="section pt-0 sm:pt-0">
        <div className="container-elite">
          <div className="card overflow-hidden p-6 sm:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">The Bitwise group</p>
                <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Other Bitwise companies</h2>
              </div>
              <Link href="/" className="text-sm font-semibold text-blue-700 hover:underline">
                Bitwise Ventures Group home →
              </Link>
            </div>
            <Reveal className="mt-8 grid gap-4 md:grid-cols-3">
              {siblings.map((item) => (
                <RevealItem key={item.slug}>
                  <Link
                    href={item.path}
                    className={cn(
                      "group flex h-full flex-col justify-between gap-4 rounded-2xl border p-5 transition-colors duration-300",
                      "border-slate-200",
                      unitTheme[item.slug].ring
                    )}
                  >
                    <UnitLockup unit={item} size="sm" />
                    <span className={cn("flex items-center gap-1 text-sm font-semibold", unitTheme[item.slug].text)}>
                      {item.sells}
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
