"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Facebook, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Twitter } from "lucide-react";
import { FormEvent, useState } from "react";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { contactInfo, getUnit, units, type UnitSlug } from "@/lib/data";

const contactItems = [
  { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}`, Icon: Mail },
  { label: "Mobile", value: contactInfo.phone, href: contactInfo.phoneHref, Icon: Phone },
  { label: "WhatsApp", value: "Chat with us", href: contactInfo.whatsappHref, Icon: MessageCircle },
  {
    label: "Office",
    value: contactInfo.officeAddress,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.officeAddress)}`,
    Icon: MapPin
  }
] as const;

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bitwise-school-of-technology-5a5296377/", Icon: Linkedin },
  { label: "X (Twitter)", href: "https://x.com/bitwiseschool", Icon: Twitter },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61578938786384", Icon: Facebook }
] as const;

export default function Contact({ defaultUnit }: { defaultUnit?: UnitSlug }) {
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // No backend yet: open the visitor's email app with the message filled in.
    const form = new FormData(event.currentTarget);
    const unit = getUnit(String(form.get("unit") ?? ""));
    const body = [
      `Name: ${form.get("name") ?? ""}`,
      `Email: ${form.get("email") ?? ""}`,
      `Company: ${form.get("company") ?? ""}`,
      `For: ${unit?.name ?? "Not sure yet"}`,
      "",
      String(form.get("message") ?? "")
    ].join("\n");
    const subject = `[${unit?.name ?? "Bitwise Ventures Group"}] Enquiry from bitwiseventuresgroup.org`;
    window.location.href = `mailto:${unit?.email ?? contactInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus(
      `Your email app should now be open. Press Send there. If nothing opened, email ${contactInfo.email} or use WhatsApp.`
    );
  };

  return (
    <section id="contact" className="section section-tint scroll-mt-20">
      <div className="container-elite">
        <SectionTitle
          eyebrow="Contact"
          title="Tell us what you want to learn, build or grow."
          description="Pick the company that fits, or choose “Not sure yet”. Your message opens in your email app, tagged for the right team."
        />

        <Reveal className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <RevealItem className="card min-w-0 p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-ink">
                  Full name
                  <input name="name" required autoComplete="name" className="field" placeholder="Your name" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-ink">
                  Email
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    className="field"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-ink">
                  Company or institution
                  <input name="company" autoComplete="organization" className="field" placeholder="Optional" />
                </label>
                <label className="grid min-w-0 gap-2 text-sm font-semibold text-ink">
                  Which company?
                  <span className="relative min-w-0">
                    {/* min-w-0: the longest option name would otherwise widen the whole form on phones */}
                    <select name="unit" defaultValue={defaultUnit ?? ""} className="field min-w-0 appearance-none truncate pr-10">
                      <option value="">Not sure yet</option>
                      {units.map((unit) => (
                        <option key={unit.slug} value={unit.slug}>
                          {unit.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                  </span>
                </label>
              </div>
              <label className="grid gap-2 text-sm font-semibold text-ink">
                How can we help?
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="field resize-none leading-7"
                  placeholder="Tell us about the course, project, campaign or report you need."
                />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <AnimatedButton type="submit" icon={<Send className="size-4" aria-hidden="true" />}>
                  Send message
                </AnimatedButton>
                <AnimatedButton
                  href={contactInfo.whatsappHref}
                  variant="secondary"
                  icon={<MessageCircle className="size-4" aria-hidden="true" />}
                >
                  WhatsApp
                </AnimatedButton>
              </div>
              <AnimatePresence>
                {status ? (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
                  >
                    {status}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </form>
          </RevealItem>

          <RevealItem className="card flex min-w-0 flex-col p-6 sm:p-8">
            <ul className="grid gap-3">
              {contactItems.map(({ label, value, href, Icon }) => {
                const external = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/60"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {label}
                        </span>
                        <span className="mt-0.5 block break-words text-sm font-semibold text-ink group-hover:text-blue-700">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 grid gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Proprietor</p>
                <p className="mt-1 text-sm font-semibold text-ink">{contactInfo.proprietor}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Contact</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {contactInfo.contactPerson}
                  <span className="block font-normal text-slate-500">{contactInfo.contactRole}</span>
                </p>
              </div>
            </div>

            <div className="mt-auto flex gap-3 pt-6">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
