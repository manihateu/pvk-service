"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { stats } from "@/lib/content";
import { Reveal } from "./Reveal";

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/^([\d\s]+)(.*)$/);
    if (!match) return;
    const num = parseInt(match[1].replace(/\s/g, ""), 10);
    const suffix = match[2];
    const controls = animate(0, num, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(`${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}

export function Stats() {
  return (
    <section className="bg-parchment py-20 sm:py-24">
      <div className="container-apple">
        <Reveal>
          <p className="text-center text-[12px] font-medium tracking-[0.08em] text-accent uppercase">
            В цифрах
          </p>
          <h2 className="section-title mx-auto mt-4 max-w-[800px] text-center text-balance text-ink">
            Масштаб, подтверждённый проектами.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-black/8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-parchment">
              <div className="px-6 py-10 text-center sm:px-8 sm:py-12">
                <div className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                  <Counter value={s.value} />
                </div>
                <p className="mx-auto mt-3 max-w-[180px] text-[14px] leading-[1.45] text-ink-muted">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
