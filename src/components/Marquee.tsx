"use client";

import { motion } from "framer-motion";

const items = [
  "Вентиляция",
  "Кондиционирование",
  "Отопление",
  "Водоснабжение",
  "Автоматизация",
  "Увлажнение",
  "Пусконаладка",
  "Сервис",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden bg-tile-dark py-5 text-white hairline-b border-white/10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-tile-dark to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-tile-dark to-transparent" />
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: [0, "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 text-[13px] tracking-[0.08em] text-white/60 uppercase">
            {item}
            <span className="inline-block h-1 w-1 rounded-full bg-accent-dark" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
