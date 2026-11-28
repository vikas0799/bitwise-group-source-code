"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BitwiseLogo, UnitLockup } from "@/components/brand/BitwiseLogo";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { navItems, type Unit } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar({ unit }: { unit?: Unit }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  const contactHref = unit ? "#contact" : "/#contact";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        isScrolled || isOpen
          ? "border-b border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl"
          : "border-b border-transparent bg-white/0"
      )}
    >
      <nav className="container-elite flex h-20 items-center justify-between gap-4" aria-label="Main">
        <Link
          href={unit ? unit.path : "/"}
          className="min-w-0 rounded-lg"
          aria-label={unit ? `${unit.name} home` : "Bitwise Ventures Group home"}
        >
          {unit ? (
            <UnitLockup unit={unit} size="sm" className="max-w-[15rem] sm:max-w-none" />
          ) : (
            <BitwiseLogo />
          )}
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative rounded-md px-3 py-2 text-sm font-semibold text-slate-600 transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-blue-600 after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <AnimatedButton href={contactHref} className="min-h-10 px-5 py-2">
            {unit ? "Get in touch" : "Start a Project"}
          </AnimatedButton>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((value) => !value)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-ink shadow-sm transition-colors hover:border-blue-300 lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-violet-500 via-blue-600 to-emerald-500"
      />

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="container-elite grid max-h-[calc(100dvh-5rem)] gap-2 overflow-y-auto py-5">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-blue-300 hover:bg-blue-50"
                  >
                    {item.label}
                    <ChevronRight className="size-4 text-blue-600" aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
              <div onClick={() => setIsOpen(false)} className="mt-2 grid">
                <AnimatedButton href={contactHref} ariaLabel="Contact Bitwise Ventures Group">
                  Contact Us
                </AnimatedButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
