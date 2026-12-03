"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useReducedMotion, useSpring } from "framer-motion";
import { useRef } from "react";
import { hero } from "@/lib/content";

const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((m) => m.DotLottieReact),
  { ssr: false }
);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 30, mass: 0.2 });

  // Image stays visible; subtle cinematic drift instead of fading out
  const imgY = useTransform(smooth, [0, 1], [0, 90]);
  const imgScale = useTransform(smooth, [0, 1], [1, 1.04]);
  const textY = useTransform(smooth, [0, 1], [0, -40]);
  const glowX = useTransform(smooth, [0, 1], ["-10%", "20%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-canvas pt-28 sm:pt-32">
      {/* Ambient animated glow */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { x: glowX }}
        className="pointer-events-none absolute top-[-120px] left-[10%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[20%] right-[5%] h-[320px] w-[320px] rounded-full bg-[#2997ff]/8 blur-[100px]"
        animate={reduce ? undefined : { y: [0, -30, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={reduce ? undefined : { y: textY }} className="container-apple relative z-10 text-center">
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
          <span className="bg-gradient-to-r from-ink/45 via-accent/60 to-ink/45 bg-[length:200%_100%] bg-clip-text text-transparent animate-[shimmer_6s_linear_infinite]">
            для объектов любой сложности.
          </span>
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
            className="group relative overflow-hidden rounded-full bg-accent px-7 py-3 text-[17px] text-white transition-transform active:scale-[0.96]"
          >
            <span className="relative z-10">{hero.primaryCta.label}</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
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
      </motion.div>

      <div className="container-wide relative mt-16 sm:mt-20">
        <motion.div
          style={reduce ? undefined : { y: imgY, scale: imgScale }}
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5" />

          {/* Lottie overlay for "not like everyone" feel */}
          <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-40">
            <DotLottieReact src="/hero-flow.lottie" loop autoplay />
          </div>

          {/* Floating glass badge */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white backdrop-blur-xl"
          >
            <div className="text-[11px] uppercase tracking-[0.08em] text-white/70">Опыт</div>
            <div className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">900+ объектов</div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-6 right-6 sm:top-8 sm:right-8 hidden sm:block rounded-2xl border border-white/20 bg-black/20 px-5 py-4 text-white backdrop-blur-xl"
          >
            <div className="text-[11px] uppercase tracking-[0.08em] text-white/70">Реакция</div>
            <div className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">60 минут</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
