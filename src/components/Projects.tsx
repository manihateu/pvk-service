"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="bg-parchment py-24 sm:py-32">
      <div className="container-apple">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-medium tracking-[0.08em] text-accent uppercase">Проекты</p>
            <h2 className="section-title mt-4 text-balance text-ink">
              Сдали более 900 объектов. <span className="text-ink/40">Под ключ.</span>
            </h2>
          </div>
          <a
            href="https://pvk-service.com#work"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[17px] text-accent hover:text-accent-hover"
          >
            Все проекты
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </Reveal>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <StaggerItem key={p.title}>
              <motion.a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-[24px] bg-tile-dark"
                whileHover="hover"
                initial="rest"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
                  <p className="text-[12px] tracking-[0.06em] text-white/60 uppercase">Проект</p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <h3 className="text-[28px] font-semibold tracking-[-0.02em] text-white sm:text-[32px]">
                      {p.title}
                    </h3>
                    <motion.span
                      variants={{ rest: { x: 0, opacity: 0.7 }, hover: { x: 4, opacity: 1 } }}
                      className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M7 17L17 7M17 7H8M17 7v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.span>
                  </div>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
