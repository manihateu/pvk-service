"use client";

import { motion } from "framer-motion";
import type { SlideData } from "@/lib/content";

type Props = {
  slides: SlideData[];
  active: number;
  progress: number;
  onSelect: (index: number) => void;
};

export function ProgressRail({ slides, active, progress, onSelect }: Props) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 px-5 pb-4 sm:px-8 sm:pb-5 lg:px-12 lg:pb-6">
      <div className="pointer-events-auto mx-auto max-w-[1800px]">
        <div className="mb-2 flex items-center justify-between gap-4 px-1">
          <div className="text-[10px] font-medium tracking-[0.28em] text-white/40 uppercase">
            Навигация
          </div>
          <div className="font-mono text-[11px] tracking-[0.2em] text-white/55">
            <span className="text-[#fe9000]">{slides[active]?.id}</span> / {slides[slides.length - 1]?.id}
          </div>
        </div>

        <div className="relative grid gap-2 sm:gap-3" style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0,1fr))` }}>
          <div className="absolute top-[13px] right-0 left-0 h-px bg-white/12" />
          <motion.div
            className="absolute top-[13px] left-0 h-px origin-left bg-[#fe9000]"
            style={{ scaleX: progress }}
          />
          {slides.map((slide, i) => {
            const isActive = i === active;
            const isPast = i < active;
            return (
              <button
                key={slide.id}
                onClick={() => onSelect(i)}
                className="group relative flex min-w-0 flex-col items-start gap-2 text-left"
                aria-label={`Перейти к слайду ${slide.id}: ${slide.title}`}
                aria-current={isActive ? "step" : undefined}
              >
                <span className="relative z-10 grid h-[27px] w-[27px] place-items-center bg-[#041126]">
                  <svg width="27" height="27" viewBox="0 0 27 27" className="absolute inset-0" aria-hidden="true">
                    <rect
                      x="0.5" y="0.5" width="26" height="26"
                      fill={isActive ? "#fe9000" : "#041126"}
                      stroke={isActive || isPast ? "#fe9000" : "rgba(244,247,251,0.25)"}
                      strokeWidth="1"
                    />
                    {isPast && (
                      <motion.path
                        d="M8 13.5 L12 17.5 L19 10"
                        fill="none" stroke="#fe9000" strokeWidth="1.8" strokeLinecap="square"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    )}
                    {isActive && (
                      <motion.rect
                        x="9" y="9" width="9" height="9" fill="#041126"
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        style={{ originX: "13.5px", originY: "13.5px" }}
                      />
                    )}
                  </svg>
                </span>
                <span className="hidden w-full min-w-0 sm:block">
                  <span className={`block font-mono text-[10px] tracking-[0.2em] ${isActive ? "text-[#fe9000]" : "text-white/35"}`}>
                    {slide.id}
                  </span>
                  <span className={`mt-0.5 block truncate text-[10px] tracking-[0.12em] uppercase transition ${isActive ? "text-white/90" : "text-white/35 group-hover:text-white/65"}`}>
                    {slide.eyebrow}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
