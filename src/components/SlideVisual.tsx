"use client";

import { motion } from "framer-motion";
import type { SlideData } from "@/lib/content";

const primary = "#fe9000";
const strokeSoft = "rgba(244,247,251,0.16)";
const strokeFaint = "rgba(244,247,251,0.1)";

export function SlideVisual({
  slide,
  active,
  index,
}: {
  slide: SlideData;
  active: boolean;
  index: number;
}) {
  const visuals = [<VentilationVisual key="v" active={active} />, <FlowVisual key="f" active={active} />, <GridVisual key="g" active={active} />, <ShieldVisual key="s" active={active} />];
  return (
    <div className="relative aspect-[4/4.5] w-full max-w-[560px] overflow-hidden border border-white/12 bg-[#071a33]/80">
      <div className="grid-bg absolute inset-0 opacity-45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(254,144,0,0.16),transparent_42%),radial-gradient(circle_at_80%_80%,rgba(5,40,88,0.55),transparent_45%)]" />
      <svg viewBox="0 0 560 630" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <motion.rect
          x="40" y="40" width="480" height="550" fill="none" stroke={strokeSoft} strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0.2 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
        {visuals[index] ?? visuals[0]}
      </svg>

      <div className="absolute top-0 left-0 p-7 sm:p-9">
        <div className="font-mono text-[11px] tracking-[0.28em] text-[#fe9000] uppercase">{slide.id} / PVK</div>
        <div className="mt-4 max-w-[240px] text-2xl leading-tight font-semibold tracking-tight text-white sm:text-3xl">
          {slide.eyebrow}
        </div>
      </div>

      <div className="absolute right-0 bottom-0 left-0 border-t border-white/12 bg-[rgba(4,17,38,0.45)] p-6 backdrop-blur-sm sm:p-8">
        <div className="grid grid-cols-3 gap-4">
          {(slide.stats ?? slide.list?.map((l) => ({ value: "•", label: l })) ?? []).slice(0, 3).map((item, i) => (
            <div key={i} className="min-w-0">
              <div className="font-mono text-lg tracking-tight text-[#fe9000] sm:text-2xl">
                {"value" in item ? item.value : "•"}
              </div>
              <div className="mt-1 text-[10px] leading-snug tracking-[0.05em] text-white/55 uppercase">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VentilationVisual({ active }: { active: boolean }) {
  return (
    <g>
      {/* Ducts */}
      <motion.path d="M75 500 L75 360 L195 360" fill="none" stroke="rgba(244,247,251,0.2)" strokeWidth="18" strokeLinecap="square"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.9 }} />
      <motion.path d="M365 360 L485 360 L485 500" fill="none" stroke="rgba(244,247,251,0.2)" strokeWidth="18" strokeLinecap="square"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.9, delay: 0.1 }} />
      <motion.path d="M280 235 L280 145" fill="none" stroke="rgba(244,247,251,0.2)" strokeWidth="18" strokeLinecap="square"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.7, delay: 0.15 }} />

      {/* Airflow */}
      {[
        "M75 470 L75 360 L195 360",
        "M365 360 L485 360 L485 470",
        "M280 235 L280 155",
      ].map((d, i) => (
        <motion.path key={i} d={d} fill="none" stroke={primary} strokeWidth="2.5" strokeLinecap="square"
          strokeDasharray="8 14"
          initial={{ pathLength: 0, strokeDashoffset: 0, opacity: 0 }}
          animate={active ? { pathLength: 1, strokeDashoffset: [0, -44], opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
          transition={{
            pathLength: { duration: 0.8, delay: 0.25 + i * 0.1 },
            opacity: { duration: 0.3, delay: 0.25 + i * 0.1 },
            strokeDashoffset: { duration: 1.2, repeat: Infinity, ease: "linear", delay: 0.4 + i * 0.1 },
          }} />
      ))}

      {/* Outer housing */}
      <motion.circle cx="280" cy="345" r="118" fill="rgba(5,40,88,0.25)" stroke={strokeSoft} strokeWidth="1.5"
        initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: active ? 1 : 0.85, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.7 }} style={{ transformOrigin: "280px 345px", transformBox: "view-box" }} />
      <motion.circle cx="280" cy="345" r="96" fill="none" stroke="rgba(254,144,0,0.28)" strokeWidth="1"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 1, delay: 0.2 }} />

      {/* Grille */}
      {[-60, -30, 0, 30, 60].map((off, i) => (
        <motion.line key={i} x1={220} y1={345 + off} x2={340} y2={345 + off} stroke="rgba(244,247,251,0.08)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.4, delay: 0.3 + i * 0.04 }} />
      ))}

      {/* Fan blades */}
      <g transform="translate(280 345)">
        <motion.g
          animate={active ? { rotate: 360 } : { rotate: 0 }}
          transition={active ? { duration: 8, ease: "linear", repeat: Infinity } : { duration: 0.4 }}
        >
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path
                d="M0 0 C12 -23, 38 -37, 64 -23 C52 -3, 28 7, 0 0 Z"
                fill="rgba(254,144,0,0.22)"
                stroke={primary}
                strokeWidth="1.2"
              />
            </g>
          ))}
          <circle cx="0" cy="0" r="22" fill="#071a33" stroke={primary} strokeWidth="2" />
          <circle cx="0" cy="0" r="8" fill={primary} />
        </motion.g>
      </g>

      {/* Air particles */}
      {[
        [150, 330, 195, 330],
        [365, 330, 410, 330],
        [150, 360, 185, 360],
        [375, 360, 420, 360],
        [280, 210, 280, 180],
        [265, 200, 265, 170],
        [295, 200, 295, 170],
      ].map(([x1, y1, x2, y2], i) => (
        <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(254,144,0,0.55)" strokeWidth="2" strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={active ? { opacity: [0, 0.8, 0], x: i < 4 ? [0, i < 2 ? 10 : 10] : 0, y: i >= 4 ? [0, -8] : 0 } : { opacity: 0 }}
          transition={{ duration: 1.4, repeat: Infinity, delay: 0.5 + i * 0.15, ease: "easeOut" }} />
      ))}

      {/* Vent cover bottom */}
      <motion.rect x="40" y="470" width="70" height="50" fill="rgba(5,40,88,0.35)" stroke="rgba(244,247,251,0.2)"
        initial={{ opacity: 0 }} animate={{ opacity: active ? 1 : 0 }} transition={{ delay: 0.3 }} />
      {[478, 486, 494, 502, 510].map((y, i) => (
        <motion.line key={i} x1="48" y1={y} x2="102" y2={y} stroke="rgba(244,247,251,0.25)" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ delay: 0.4 + i * 0.04 }} />
      ))}
      <motion.rect x="450" y="470" width="70" height="50" fill="rgba(5,40,88,0.35)" stroke="rgba(244,247,251,0.2)"
        initial={{ opacity: 0 }} animate={{ opacity: active ? 1 : 0 }} transition={{ delay: 0.3 }} />
      {[478, 486, 494, 502, 510].map((y, i) => (
        <motion.line key={`r-${i}`} x1="458" y1={y} x2="512" y2={y} stroke="rgba(244,247,251,0.25)" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ delay: 0.4 + i * 0.04 }} />
      ))}
    </g>
  );
}

function FlowVisual({ active }: { active: boolean }) {
  const bars = [120, 180, 150, 230, 190, 260, 210];
  return (
    <g>
      <motion.line x1="80" y1="500" x2="490" y2="500" stroke={strokeSoft} initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.8 }} />
      <motion.line x1="80" y1="500" x2="80" y2="160" stroke={strokeSoft} initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.8 }} />
      {bars.map((h, i) => {
        const x = 115 + i * 52;
        const y = 500 - h;
        return (
          <motion.rect key={i} x={x} y={y} width="28" height={h}
            fill={i === 5 ? "rgba(254,144,0,0.85)" : "rgba(5,40,88,0.7)"}
            stroke={i === 5 ? primary : "rgba(244,247,251,0.18)"}
            initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: active ? 1 : 0, opacity: active ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.15 + i * 0.06 }} style={{ transformOrigin: `${x + 14}px 500px`, transformBox: "fill-box" }} />
        );
      })}
      <motion.path d="M129 360 L181 300 L233 330 L285 250 L337 290 L389 220 L441 270" fill="none" stroke={primary} strokeWidth="2.5"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 1.1, delay: 0.4 }} />
      {[ [129,360],[181,300],[233,330],[285,250],[337,290],[389,220],[441,270] ].map(([x,y],i)=>(
        <motion.rect key={i} x={x-4} y={y-4} width="8" height="8" fill="#041126" stroke={primary}
          initial={{ scale: 0 }} animate={{ scale: active ? 1 : 0 }} transition={{ delay: 0.55 + i * 0.05 }} style={{ transformOrigin: `${x}px ${y}px`, transformBox: "fill-box" }} />
      ))}
    </g>
  );
}

function GridVisual({ active }: { active: boolean }) {
  const nodes = [
    [140,220],[280,220],[420,220],
    [140,340],[280,340],[420,340],
    [140,460],[280,460],[420,460],
  ];
  const edges: [number,number][] = [[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[0,3],[3,6],[1,4],[4,7],[2,5],[5,8],[0,4],[4,8],[2,4],[4,6]];
  return (
    <g>
      {edges.map(([a,b], i) => (
        <motion.line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke={i % 3 === 0 ? "rgba(254,144,0,0.45)" : strokeFaint} strokeWidth={i % 3 === 0 ? 1.5 : 1}
          initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.7, delay: i * 0.03 }} />
      ))}
      {nodes.map(([x,y], i) => {
        const main = [0,4,8].includes(i);
        return (
          <motion.g key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: active ? 1 : 0, opacity: active ? 1 : 0 }} transition={{ delay: 0.2 + i * 0.04 }} style={{ transformOrigin: `${x}px ${y}px`, transformBox: "fill-box" }}>
            <rect x={x-18} y={y-18} width="36" height="36" fill={main ? "rgba(254,144,0,0.14)" : "rgba(5,40,88,0.35)"} stroke={main ? primary : "rgba(244,247,251,0.22)"} />
            <rect x={x-5} y={y-5} width="10" height="10" fill={main ? primary : "rgba(244,247,251,0.65)"} />
          </motion.g>
        );
      })}
      <g transform="translate(280 340)">
        <motion.rect x="-30" y="-30" width="60" height="60" fill="none" stroke={primary} strokeWidth="1.5"
          animate={active ? { rotate: [0, 90, 0], scale: [1, 1.06, 1] } : {}}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      </g>
    </g>
  );
}

function ShieldVisual({ active }: { active: boolean }) {
  return (
    <g>
      <motion.path d="M280 150 L390 195 L390 315 C390 400 340 470 280 510 C220 470 170 400 170 315 L170 195 Z"
        fill="rgba(5,40,88,0.28)" stroke={primary} strokeWidth="1.5"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 1.2 }} />
      <motion.path d="M280 185 L360 220 L360 315 C360 380 325 435 280 468 C235 435 200 380 200 315 L200 220 Z"
        fill="none" stroke="rgba(244,247,251,0.18)" strokeWidth="1"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 1, delay: 0.2 }} />
      <motion.path d="M235 320 L270 355 L330 285" fill="none" stroke={primary} strokeWidth="5" strokeLinecap="square"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.7, delay: 0.5 }} />
      {[210, 280, 350].map((y, i) => (
        <motion.line key={y} x1="90" y1={y} x2={i === 1 ? 170 : 150} y2={y} stroke="rgba(254,144,0,0.45)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }} />
      ))}
      {[210, 280, 350].map((y, i) => (
        <motion.line key={y} x1={i === 1 ? 390 : 410} y1={y} x2="470" y2={y} stroke="rgba(254,144,0,0.45)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }} />
      ))}
      {[{x:90,y:210},{x:150,y:280},{x:90,y:350},{x:470,y:210},{x:410,y:280},{x:470,y:350}].map((p, i) => (
        <motion.rect key={i} x={p.x-4} y={p.y-4} width="8" height="8" fill="#041126" stroke={primary}
          initial={{ scale: 0 }} animate={{ scale: active ? 1 : 0 }} transition={{ delay: 0.55 + i * 0.05 }} style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "fill-box" }} />
      ))}
    </g>
  );
}
