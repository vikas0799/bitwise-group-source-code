"use client";

import { Award, Target, Users, Zap } from "lucide-react";
import { BitwiseLogo } from "@/components/brand/BitwiseLogo";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";

const visionPillars = [
  { icon: Target, label: "One Vision", description: "Clear direction for every company in the group" },
  { icon: Zap, label: "Four Powers", description: "Education, technology, marketing and data" },
  { icon: Users, label: "Founder-led", description: "Direct access to the person doing the work" },
  { icon: Award, label: "Honest Delivery", description: "Clear scope, clear pricing, no padding" }
] as const;

export default function BrandBanner() {
  return (
    <section className="section relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-lines-dark bg-[length:56px_56px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
        <div className="absolute -left-32 top-0 size-[28rem] animate-drift rounded-full bg-blue-600/30 blur-[90px]" />
        <div className="absolute -right-24 bottom-0 size-[26rem] animate-drift-slow rounded-full bg-violet-600/25 blur-[90px]" />
      </div>

      <div className="container-elite relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionTitle
            align="left"
            tone="dark"
            eyebrow="Our promise"
            title={
              <>
                Innovate. Transform.{" "}
                <span className="bg-gradient-to-r from-blue-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                  Grow Together.
                </span>
              </>
            }
            description="One connected group bringing together training, software engineering, digital marketing and data analysis. Every company carries the same master Bitwise logo and the same standard of work."
          />
          <div className="mt-8 inline-flex rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
            <BitwiseLogo tone="dark" />
          </div>
        </div>

        <Reveal className="grid gap-4 sm:grid-cols-2">
          {visionPillars.map(({ icon: Icon, label, description }) => (
            <RevealItem
              key={label}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors duration-300 hover:border-blue-400/50 hover:bg-white/[0.07]"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-900/40 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-white">{label}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
