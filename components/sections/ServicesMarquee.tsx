import { units } from "@/lib/data";
import { unitTheme } from "@/lib/unitTheme";
import { cn } from "@/lib/utils";

const items = units.flatMap((unit) =>
  unit.services.slice(0, 5).map((service) => ({ service, slug: unit.slug }))
);

/** Endless strip of services. Pure CSS; pauses on hover and stops for reduced motion. */
export default function ServicesMarquee() {
  return (
    <div className="relative border-y border-slate-200 bg-white py-5" aria-label="Services across Bitwise companies">
      <div className="mask-fade-x flex overflow-hidden">
        <ul className="pause-on-hover flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {[...items, ...items].map(({ service, slug }, index) => (
            <li
              key={`${service}-${index}`}
              aria-hidden={index >= items.length ? true : undefined}
              className="flex shrink-0 items-center gap-3 whitespace-nowrap text-sm font-semibold text-slate-500"
            >
              <span className={cn("size-2 rounded-full", unitTheme[slug].solid)} />
              {service}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
