"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { navItems, contacts } from "@/lib/content";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled ? "glass-nav hairline-b" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-12 w-[min(1120px,calc(100%-48px))] items-center justify-between gap-6">
          <a href="#" className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
            ПВК-Сервис
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Основная навигация">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] tracking-[-0.01em] text-ink/80 transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a href={contacts.phoneHref} className="text-[12px] text-ink/80 hover:text-ink transition-colors">
              {contacts.phone}
            </a>
            <a
              href="#contact"
              className="rounded-full bg-accent px-3.5 py-1.5 text-[12px] text-white transition-transform active:scale-[0.96] hover:bg-accent-hover"
            >
              Заказать звонок
            </a>
          </div>

          <button
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="relative z-50 flex h-8 w-8 items-center justify-center md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute h-px w-5 bg-ink transition-all duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-px w-5 bg-ink transition-all duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </motion.header>

      <motion.div
        aria-hidden={!open}
        initial={false}
        animate={open ? { opacity: 1, pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" }}
        className="fixed inset-0 z-40 bg-canvas/96 backdrop-blur-xl md:hidden"
      >
        <nav className="flex h-full flex-col items-center justify-center gap-8">
          {navItems.map((item, i) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              initial={false}
              animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ delay: open ? 0.05 + i * 0.05 : 0, duration: 0.4 }}
              className="text-[28px] font-semibold tracking-[-0.02em] text-ink"
            >
              {item.label}
            </motion.a>
          ))}
          <motion.a
            href={contacts.phoneHref}
            initial={false}
            animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ delay: open ? 0.25 : 0 }}
            className="mt-4 text-accent text-[17px]"
          >
            {contacts.phone}
          </motion.a>
        </nav>
      </motion.div>
    </>
  );
}
