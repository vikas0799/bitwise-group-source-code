import { ArrowUpRight, Facebook, Globe2, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Link from "next/link";
import { BitwiseLogo, UnitLockup } from "@/components/brand/BitwiseLogo";
import { contactInfo, navItems, units, type Unit } from "@/lib/data";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bitwise-school-of-technology-5a5296377/", Icon: Linkedin },
  { label: "X (Twitter)", href: "https://x.com/bitwiseschool", Icon: Twitter },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61578938786384", Icon: Facebook }
] as const;

export default function Footer({ unit }: { unit?: Unit }) {
  return (
    <footer className="relative overflow-hidden bg-ink text-slate-300">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-violet-500 via-blue-500 to-emerald-500" />
      <div className="container-elite grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1.1fr]">
        <div>
          <Link href={unit ? unit.path : "/"} className="inline-block rounded-lg">
            {unit ? <UnitLockup unit={unit} tone="dark" /> : <BitwiseLogo tone="dark" />}
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            A multi-domain group helping people and organizations learn, build, grow and run
            with modern digital systems. Innovate. Transform. Grow Together.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:text-white"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Companies</h2>
          <ul className="mt-5 grid gap-3 text-sm">
            {units.map((item) => (
              <li key={item.slug}>
                <Link href={item.path} className="transition-colors hover:text-white">
                  {item.name}
                </Link>
                {item.externalSite ? (
                  <a
                    href={item.externalSite.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex items-center gap-1 text-xs text-violet-300 hover:text-violet-200"
                  >
                    {item.externalSite.label}
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Explore</h2>
          <ul className="mt-5 grid gap-3 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Contact</h2>
          <ul className="mt-5 grid gap-3 text-sm">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="flex gap-3 break-all transition-colors hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-blue-400" aria-hidden="true" />
                {contactInfo.email}
              </a>
            </li>
            <li>
              <a href={contactInfo.phoneHref} className="flex gap-3 transition-colors hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-blue-400" aria-hidden="true" />
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a href={contactInfo.websiteHref} className="flex gap-3 transition-colors hover:text-white">
                <Globe2 className="mt-0.5 size-4 shrink-0 text-blue-400" aria-hidden="true" />
                {contactInfo.website}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-blue-400" aria-hidden="true" />
              {contactInfo.officeAddress}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="container-elite flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Bitwise Ventures Group. All rights reserved.</p>
          <p>One Vision. Four Powers. Endless Possibilities.</p>
        </div>
      </div>
    </footer>
  );
}
