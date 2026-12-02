"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";
import { slides } from "@/lib/content";
import { ProgressRail } from "./ProgressRail";
import { SlideVisual } from "./SlideVisual";
import { Header } from "./Header";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

export function HorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useGSAP(
    () => {
      if (reduced) return;
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const steps = slides.length - 1;
      let lastIdx = 0;
      let wheelAccum = 0;
      let wheelTimer: ReturnType<typeof setTimeout> | null = null;
      let snapping = false;

      const snapToIndex = (idx: number) => {
        const st = triggerRef.current;
        if (!st) return;
        const clamped = Math.max(0, Math.min(steps, idx));
        if (clamped === lastIdx) return;
        snapping = true;
        lastIdx = clamped;
        setActive(clamped);
        const target = st.start + (st.end - st.start) * (clamped / steps);
        gsap.to(window, {
          scrollTo: target,
          duration: 0.55,
          ease: "power3.inOut",
          overwrite: "auto",
          onComplete: () => { snapping = false; },
        });
      };

      const onWheel = (e: WheelEvent) => {
        const st = triggerRef.current;
        if (!st) return;
        const y = window.scrollY;
        // Only hijack wheel while in the pinned range
        if (y < st.start - 2 || y > st.end + 2) return;
        e.preventDefault();
        if (snapping) return;
        wheelAccum += e.deltaY;
        if (wheelTimer) clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => { wheelAccum = 0; }, 140);
        const threshold = 60;
        if (Math.abs(wheelAccum) >= threshold) {
          const dir = wheelAccum > 0 ? 1 : -1;
          wheelAccum = 0;
          snapToIndex(lastIdx + dir);
        }
      };

      window.addEventListener("wheel", onWheel, { passive: false });

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          pinSpacing: true,
          scrub: true,
          start: "top top",
          end: () => `+=${getDistance() * 1.1}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            setProgress(self.progress);
            if (!snapping) {
              const idx = Math.min(steps, Math.max(0, Math.round(self.progress * steps)));
              if (idx !== lastIdx) {
                lastIdx = idx;
                setActive((prev) => (prev === idx ? prev : idx));
              }
            }
          },
        },
      });
      triggerRef.current = tween.scrollTrigger ?? null;
      ScrollTrigger.refresh();

      return () => {
        window.removeEventListener("wheel", onWheel);
        if (wheelTimer) clearTimeout(wheelTimer);
        triggerRef.current = null;
      };
      triggerRef.current = tween.scrollTrigger ?? null;
      ScrollTrigger.refresh();

      return () => {
        triggerRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  const scrollToSlide = useCallback((index: number) => {
    const st = triggerRef.current;
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    if (!st) {
      document.getElementById(`slide-${clamped}`)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const target = st.start + (st.end - st.start) * (clamped / (slides.length - 1));
    gsap.to(window, { scrollTo: target, duration: 0.6, ease: "power3.inOut", overwrite: "auto" });
  }, []);

  if (reduced) {
    return (
      <>
        <Header onNavigate={scrollToSlide} />
        <main className="pt-20">
          {slides.map((slide, i) => (
            <section key={slide.id} id={`slide-${i}`} className="min-h-screen border-b border-white/10">
              <SlideSection slide={slide} active index={i} />
            </section>
          ))}
        </main>
      </>
    );
  }

  return (
    <>
      <Header onNavigate={scrollToSlide} />
      <main>
        <section ref={sectionRef} className="relative h-[100svh] overflow-hidden bg-[#041126]">
          <div className="noise pointer-events-none absolute inset-0 z-0" />
          <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(254,144,0,0.10),transparent_45%),radial-gradient(ellipse_at_85%_100%,rgba(5,40,88,0.55),transparent_45%)]" />
          <div
            ref={trackRef}
            className="relative z-10 flex h-full will-change-transform"
            style={{ width: `${slides.length * 100}vw` }}
          >
            {slides.map((slide, i) => (
              <div
                key={slide.id}
                id={`slide-${i}`}
                className="relative h-full w-screen shrink-0"
                style={{ opacity: active === i ? 1 : 0.35, transition: 'opacity 400ms ease' }}
              >
                <SlideSection slide={slide} active={active === i} onNavigate={scrollToSlide} index={i} />
              </div>
            ))}
          </div>
          <ProgressRail
            slides={slides}
            active={active}
            progress={progress}
            onSelect={scrollToSlide}
          />
        </section>
      </main>
    </>
  );
}

function SlideSection({
  slide,
  active,
  onNavigate,
  index,
}: {
  slide: (typeof slides)[number];
  active: boolean;
  onNavigate?: (index: number) => void;
  index: number;
}) {
  const isContact = slide.id === "05";

  return (
    <div className="relative flex h-full w-full overflow-hidden">
      {slide.background && (
        <>
          <div
            className="absolute inset-0 scale-[1.03] bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.background})` }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,17,38,0.92)_0%,rgba(4,17,38,0.78)_38%,rgba(4,17,38,0.58)_68%,rgba(4,17,38,0.84)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,17,38,0.25)_0%,rgba(4,17,38,0.15)_45%,rgba(4,17,38,0.55)_100%)]" />
        </>
      )}
      <div className="grid-bg absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(254,144,0,0.05),transparent_35%,rgba(5,40,88,0.12)_70%,transparent)]" />

      <div className="relative mx-auto grid h-full w-full max-w-[1800px] grid-cols-1 items-center gap-6 px-5 pt-24 pb-28 sm:px-8 sm:pb-32 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-12 lg:pt-28 lg:pb-32">
        <div className="max-w-[760px]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs tracking-[0.3em] text-[#fe9000]">{slide.id}</span>
                <span className="h-px w-10 bg-white/25" />
                <span className="text-[11px] font-medium tracking-[0.28em] text-white/55 uppercase">
                  {slide.eyebrow}
                </span>
              </div>

              <h1 className="mt-6 max-w-[12ch] text-[clamp(2.2rem,6vw,5.8rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-[#f4f7fb]">
                {slide.title}
              </h1>

              <p className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-white/62 sm:text-lg">
                {slide.description}
              </p>

              {!isContact && (
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={slide.cta.href}
                    onClick={(e) => {
                      if (slide.cta.href.startsWith("#slide-") && onNavigate) {
                        e.preventDefault();
                        onNavigate(Number(slide.cta.href.replace("#slide-", "")));
                      }
                      if (slide.cta.href === "#contact" && onNavigate) {
                        e.preventDefault();
                        onNavigate(4);
                      }
                    }}
                    className="group inline-flex items-center gap-3 border border-[#fe9000] bg-[#fe9000] px-6 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#041126] uppercase transition hover:bg-transparent hover:text-[#fe9000]"
                  >
                    {slide.cta.label}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </a>
                  <a
                    href="tel:+79372753785"
                    className="inline-flex items-center gap-3 border border-white/20 px-6 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-white/85 uppercase transition hover:border-[#fe9000]/60 hover:text-white"
                  >
                    Позвонить
                  </a>
                </div>
              )}

              {slide.list && (
                <ul className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-3">
                  {slide.list.map((item) => (
                    <li key={item} className="border border-white/10 bg-[rgba(5,40,88,0.22)] px-4 py-3 text-sm text-white/72">
                      <span className="mr-2 inline-block h-1.5 w-1.5 bg-[#fe9000] align-middle" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {isContact && (
                <div className="mt-8 space-y-4 max-w-[560px]">
                  <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
                    {[
                      { k: "Телефон", v: slide.contacts!.phone, href: slide.contacts!.phoneHref },
                      { k: "Email", v: slide.contacts!.email, href: `mailto:${slide.contacts!.email}` },
                      { k: "Адрес", v: slide.contacts!.address },
                      { k: "Режим работы", v: slide.contacts!.hours },
                    ].map((item) => (
                      <div key={item.k} className="bg-[#041126] p-4">
                        <div className="text-[10px] tracking-[0.24em] text-white/40 uppercase">{item.k}</div>
                        {item.href ? (
                          <a href={item.href} className="mt-2 block text-sm text-white/85 transition hover:text-[#fe9000]">{item.v}</a>
                        ) : (
                          <div className="mt-2 text-sm text-white/85">{item.v}</div>
                        )}
                      </div>
                    ))}
                  </div>
                  <form className="grid gap-px border border-white/10 bg-white/10 lg:hidden" onSubmit={(e) => e.preventDefault()}>
                    <label className="block bg-[#041126] p-4">
                      <span className="text-[10px] tracking-[0.24em] text-white/40 uppercase">Имя</span>
                      <input className="mt-2 w-full bg-transparent text-white outline-none placeholder:text-white/25" placeholder="Ваше имя" name="name" />
                    </label>
                    <label className="block bg-[#041126] p-4">
                      <span className="text-[10px] tracking-[0.24em] text-white/40 uppercase">Телефон</span>
                      <input className="mt-2 w-full bg-transparent text-white outline-none placeholder:text-white/25" placeholder="+7 (___) ___-__-__" name="phone" />
                    </label>
                    <div className="bg-[#041126] p-4">
                      <button type="submit" className="w-full border border-[#fe9000] bg-[#fe9000] px-6 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#041126] uppercase transition hover:bg-transparent hover:text-[#fe9000]">
                        Отправить заявку
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative hidden lg:flex lg:items-center lg:justify-end">
          {isContact ? (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: active ? 1 : 0.6, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[560px] border border-white/10 bg-[#071a33]/90 backdrop-blur-sm"
            >
              <div className="border-b border-white/10 px-6 py-5">
                <div className="text-[10px] tracking-[0.28em] text-[#fe9000] uppercase">Заявка</div>
                <div className="mt-2 text-xl font-semibold tracking-tight">Обсудить проект</div>
              </div>
              <form className="grid gap-px bg-white/10" onSubmit={(e) => e.preventDefault()}>
                <label className="block bg-[#071a33] p-4">
                  <span className="text-[10px] tracking-[0.24em] text-white/40 uppercase">Имя</span>
                  <input className="mt-2 w-full bg-transparent text-white outline-none placeholder:text-white/25" placeholder="Ваше имя" name="name" />
                </label>
                <label className="block bg-[#071a33] p-4">
                  <span className="text-[10px] tracking-[0.24em] text-white/40 uppercase">Телефон</span>
                  <input className="mt-2 w-full bg-transparent text-white outline-none placeholder:text-white/25" placeholder="+7 (___) ___-__-__" name="phone" />
                </label>
                <label className="block bg-[#071a33] p-4">
                  <span className="text-[10px] tracking-[0.24em] text-white/40 uppercase">Сообщение</span>
                  <textarea className="mt-2 min-h-24 w-full resize-none bg-transparent text-white outline-none placeholder:text-white/25" placeholder="Опишите задачу" name="message" />
                </label>
                <div className="bg-[#071a33] p-4">
                  <button type="submit" className="w-full border border-[#fe9000] bg-[#fe9000] px-6 py-4 text-[11px] font-semibold tracking-[0.22em] text-[#041126] uppercase transition hover:bg-transparent hover:text-[#fe9000]">
                    Отправить заявку
                  </button>
                  <p className="mt-3 text-[11px] leading-relaxed text-white/35">
                    Нажимая кнопку, вы даете согласие на обработку персональных данных.
                  </p>
                </div>
              </form>
            </motion.div>
          ) : (
            <>
              <div className="absolute top-6 -left-4 font-mono text-[120px] leading-none font-semibold tracking-tighter text-white/[0.04] select-none">
                {slide.id}
              </div>
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: active ? 1 : 0.55, x: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[560px]"
              >
                <SlideVisual slide={slide} active={active} index={index} />
              </motion.div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
