"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { advantages } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

export function AdvantageSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={ref} id="advantages" className="relative overflow-hidden bg-tile-dark py-24 text-white sm:py-32">
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y }}
        className="pointer-events-none absolute -top-24 right-[-10%] h-[480px] w-[480px] rounded-full bg-accent/20 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: y2 }}
        className="pointer-events-none absolute bottom-0 left-[-5%] h-[360px] w-[360px] rounded-full bg-[#2997ff]/10 blur-[100px]"
      />

      <div className="container-apple relative">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-[12px] font-medium tracking-[0.08em] text-accent-dark uppercase">Почему мы</p>
            <h2 className="section-title mt-4 text-balance text-white">
              Профессионально. <span className="text-white/45">Надежно.</span>
            </h2>
            <p className="mt-6 max-w-[480px] text-[17px] leading-[1.55] text-white/65">
              Благодаря огромному опыту реализации проектов наша команда производит монтаж объектов любой сложности — от частных до государственных.
            </p>
            <div className="mt-10 hairline-t border-white/15 pt-8">
              <p className="text-[14px] text-white/45">География работ</p>
              <p className="mt-2 text-[21px] font-semibold tracking-[-0.01em] text-white">
                От Новосибирска до Ростова-на-Дону
              </p>
            </div>
          </Reveal>

          <Stagger className="grid gap-4 sm:grid-cols-2">
            {advantages.map((a, i) => (
              <StaggerItem key={a.title}>
                <div className="group h-full rounded-[20px] border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:bg-white/[0.06]">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-dark/15 text-[13px] font-semibold text-accent-dark">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-5 text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-white">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-white/60">{a.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
