"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { hero } from "@/lib/content";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-canvas pt-28 sm:pt-32">
      <div className="container-apple relative z-10 text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-[12px] font-medium tracking-[0.08em] text-accent uppercase"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="hero-title mx-auto mt-5 max-w-[980px] text-balance text-ink"
        >
          Инженерные системы{" "}
          <span className="text-ink/45">для объектов любой сложности.</span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="section-lead mx-auto mt-6 max-w-[720px] text-ink-muted"
        >
          {hero.lead}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={hero.primaryCta.href}
            className="rounded-full bg-accent px-7 py-3 text-[17px] text-white transition-all hover:bg-accent-hover active:scale-[0.96]"
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="group inline-flex items-center gap-1.5 text-[17px] text-accent transition-colors hover:text-accent-hover"
          >
            {hero.secondaryCta.label}
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </div>

      <motion.div style={{ opacity }} className="container-wide relative mt-16 sm:mt-20">
        <motion.div
          style={reduce ? undefined : { y, scale }}
          className="relative mx-auto aspect-[16/9] max-w-[1280px] overflow-hidden rounded-[28px] bg-parchment sm:rounded-[36px]"
        >
          <Image
            src={hero.image}
            alt="Инженерные системы ПВК-Сервис"
            fill
            priority
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10" />
        </motion.div>
      </motion.div>
    </section>
  );
}
