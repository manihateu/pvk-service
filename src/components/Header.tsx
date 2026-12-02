"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const links = [
  { label: "Услуги", href: "#slide-1" },
  { label: "Проекты", href: "#slide-2" },
  { label: "Контакты", href: "#slide-4" },
];

export function Header({ onNavigate }: { onNavigate?: (index: number) => void }) {
  const map: Record<string, number> = { "#slide-1": 1, "#slide-2": 2, "#slide-4": 4 };
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex h-20 max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#slide-0" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(0); } }} className="flex items-center gap-3 text-white">
          <Image
            src="/pvk-logo.png"
            alt="ПВК-Сервис"
            width={213}
            height={66}
            priority
            className="h-9 w-auto brightness-0 invert"
          />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                const idx = map[link.href];
                if (onNavigate && idx !== undefined) { e.preventDefault(); onNavigate(idx); }
              }}
              className="text-[11px] font-medium tracking-[0.22em] text-white/70 uppercase transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="tel:+79372753785"
          className="border border-white/25 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition hover:border-[#fe9000] hover:text-[#fe9000]"
        >
          8 (937) 275 37-85
        </a>
      </div>
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12"><div className="h-px bg-white/10" /></div>
    </motion.header>
  );
}
