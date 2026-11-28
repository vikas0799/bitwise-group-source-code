"use client";

import { Award, Handshake, Layers3, Lightbulb, ShieldCheck, TrendingUp } from "lucide-react";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { features } from "@/lib/data";

const icons = [Lightbulb, Layers3, ShieldCheck, Award, TrendingUp, Handshake] as const;

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container-elite">
        <SectionTitle
          eyebrow="Why choose us"
          title="Built like a technology partner, measured like a growth partner."
          description="The value is not only in what we create. It is in how cleanly it plugs into the business, how fast teams adopt it and how long it keeps compounding."
        />

        <Reveal className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = icons[index];
            return (
              <RevealItem key={feature.title} className="card card-hover group h-full p-7">
                <div className="flex items-start justify-between gap-5">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                    {feature.metric}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
