"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { assembly } from "@/lib/content";

const VentScene = dynamic(
  () => import("./vent/VentScene").then((module) => module.VentScene),
  { ssr: false },
);

export function VentAssembly() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "320px 0px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const assemblyProgress = useTransform(scrollYProgress, [0.03, 0.93], [0, 1], {
    clamp: true,
  });
  const hintOpacity = useTransform(scrollYProgress, [0, 0.06, 0.14], [1, 1, 0]);

  const [step, setStep] = useState(reduce ? assembly.steps.length - 1 : 0);
  const [done, setDone] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (reduce) {
      setStep(assembly.steps.length - 1);
      setDone(true);
      return;
    }
    const p = Math.min(1, Math.max(0, (value - 0.03) / 0.9));
    setStep(p < 0.14 ? 0 : p < 0.54 ? 1 : 2);
    setDone(p > 0.9);
  });

  const active = assembly.steps[step];

  return (
    <section
      id="assembly"
      ref={sectionRef}
      className="relative bg-parchment"
      style={reduce ? undefined : { height: "320svh" }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Световая подложка */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_65%_at_62%_42%,#ffffff_0%,#f5f5f7_58%,#f0f0f3_100%)]" />

        {/* 3D-сцена */}
        <div className="pointer-events-none absolute inset-x-0 top-[24%] bottom-[37%] z-10 sm:top-[20%] lg:inset-y-0 lg:bottom-0 lg:left-[38%] lg:right-0">
          {inView ? (
            <div className="pointer-events-auto h-full w-full">
              <VentScene
                progress={assemblyProgress}
                onReady={() => setSceneReady(true)}
                onFail={() => setSceneFailed(true)}
              />
            </div>
          ) : null}

          {!sceneReady && !sceneFailed ? (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-ink-faint">
                <span className="h-8 w-8 animate-spin rounded-full border-2 border-black/10 border-t-accent" />
                <span className="text-[12px] uppercase tracking-[0.08em]">
                  Загружаем 3D
                </span>
              </div>
            </div>
          ) : null}

          {sceneFailed ? (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-8 text-center">
              <p className="max-w-[280px] text-[14px] leading-[1.5] text-ink-faint">
                3D-сцена недоступна на этом устройстве. Схема узла — в разделе
                услуг.
              </p>
            </div>
          ) : null}
        </div>

        {/* Текст */}
        <div className="relative z-20 flex h-full flex-col justify-between px-6 py-8 sm:px-10 lg:w-[42%] lg:py-16">
          <div className="max-w-[460px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-accent">
              {assembly.eyebrow}
            </p>
            <h2 className="section-title mt-3 text-balance text-ink">
              {assembly.title}
            </h2>
            <p className="section-lead mt-5 hidden max-w-[400px] text-ink-muted sm:block">
              {assembly.lead}
            </p>
          </div>

          <div className="max-w-[460px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.tag}
                initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[26px] border border-black/[0.06] bg-white/75 p-6 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-7"
              >
                <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                  <span>{active.tag}</span>
                  <span className="h-px w-8 bg-accent/30" />
                  <span className="text-ink-faint">{active.label}</span>
                </div>
                <h3 className="mt-4 text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[28px]">
                  {active.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.55] text-ink-muted sm:text-[15px]">
                  {active.text}
                </p>

                <div className="relative mt-6 h-[3px] rounded-full bg-black/10">
                  <motion.div
                    className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-accent"
                    style={{ scaleX: reduce ? 1 : assemblyProgress }}
                  />
                  {assembly.steps.map((item, index) => (
                    <span
                      key={item.tag}
                      className={`absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-300 ${
                        index <= step
                          ? "border-accent bg-accent"
                          : "border-black/15 bg-white"
                      }`}
                      style={{
                        left: `${(index / (assembly.steps.length - 1)) * 100}%`,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence initial={false}>
              {done || reduce ? (
                <motion.div
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-5">
                    <a
                      href={assembly.final.cta.href}
                      className="rounded-full bg-accent px-6 py-3 text-[15px] text-white transition-all hover:bg-accent-hover active:scale-[0.97]"
                    >
                      {assembly.final.cta.label}
                    </a>
                    <p className="text-[13px] text-ink-muted">
                      {assembly.final.title}
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* Подсказка о прокрутке */}
        <motion.div
          style={{ opacity: reduce ? 0 : hintOpacity }}
          className="pointer-events-none absolute right-6 top-8 z-20 hidden items-center gap-2 text-[12px] uppercase tracking-[0.08em] text-ink-faint sm:right-10 lg:top-16 lg:flex"
        >
          <span>{assembly.hint}</span>
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 5v14m0 0l-5-5m5 5l5-5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
