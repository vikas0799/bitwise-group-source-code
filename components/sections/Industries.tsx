"use client";

import { Factory, GraduationCap, Leaf, PackageCheck, Rocket, Store } from "lucide-react";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { industries } from "@/lib/data";

const industryIcons = [GraduationCap, Leaf, Factory, Store, Rocket, PackageCheck] as const;
const industryCopy = [
  "Learning platforms, cohort analytics and institution-scale digital delivery.",
  "Farm operations, supply intelligence and market enablement for agriculture teams.",
  "Fleet visibility, workflow automation and business reporting for movement-heavy companies.",
  "Commerce systems, customer growth and inventory-informed decision support.",
  "Product launch systems, analytics discipline and growth architecture for founders.",
  "Affordable technology stacks, automation and marketing systems built for traction."
] as const;

export default function Industries() {
  return (
    <section id="industries" className="section section-tint scroll-mt-20">
      <div className="container-elite">
        <SectionTitle
          eyebrow="Industries served"
          title="Specialized enough for domain needs. Flexible enough for tomorrow."
          description="Bitwise Ventures Group works across sectors where technology, data and capability building can unlock measurable growth."
        />

        <Reveal className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = industryIcons[index];
            return (
              <RevealItem
                key={industry}
                as="article"
                className="card card-hover group relative min-h-60 overflow-hidden p-7"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-blue-100/0 transition-colors duration-500 group-hover:bg-blue-100/70" />
                <div className="relative flex h-full flex-col">
                  <Icon
                    className="size-9 text-blue-600 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <h3 className="mt-7 text-2xl font-bold">{industry}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{industryCopy[index]}</p>
                  <div className="mt-auto pt-8">
                    <span className="block h-0.5 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-[width] duration-500 group-hover:w-full" />
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
