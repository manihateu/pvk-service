"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { type MouseEvent } from "react";
import { services } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <StaggerItem className="h-full">
      <motion.div
        onMouseMove={onMove}
        className="group relative h-full overflow-hidden rounded-[24px] bg-parchment"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`radial-gradient(500px circle at ${mx}px ${my}px, rgba(0,102,204,0.08), transparent 60%)`,
          }}
        />
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
        <div className="relative p-7 sm:p-8">
          <h3 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
            {service.title}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.55] text-ink-muted">
            {service.description}
          </p>
          <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] text-accent">
            Подробнее
            <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-canvas py-24 sm:py-32">
      <div className="container-apple">
        <Reveal className="max-w-[760px]">
          <p className="text-[12px] font-medium tracking-[0.08em] text-accent uppercase">Услуги</p>
          <h2 className="section-title mt-4 text-balance text-ink">
            Полный цикл инженерных работ.{" "}
            <span className="text-ink/40">Под ключ.</span>
          </h2>
          <p className="section-lead mt-5 max-w-[640px] text-ink-muted">
            От проектирования и монтажа до пусконаладки, технического надзора и сервисного сопровождения.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
