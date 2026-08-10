"use client";

import { useEffect, useRef, useState } from "react";
import type { Skill } from "@/data/skills";

const RADIUS = 52;
const CIRC = 2 * Math.PI * RADIUS;

export default function SkillRing({ skill }: { skill: Skill }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1400;
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 2);
            setPct(Math.floor(eased * skill.percent));
            if (progress < 1) requestAnimationFrame(tick);
            else setPct(skill.percent);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [skill.percent]);

  const offset = CIRC - (pct / 100) * CIRC;

  return (
    <div
      ref={ref}
      className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-white/[0.02] p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50"
    >
      <div className="relative h-[118px] w-[118px]">
        <svg width={118} height={118} className="-rotate-90">
          <circle
            cx={59}
            cy={59}
            r={RADIUS}
            fill="none"
            stroke="rgba(148,163,184,0.12)"
            strokeWidth={8}
          />
          <circle
            cx={59}
            cy={59}
            r={RADIUS}
            fill="none"
            stroke={skill.color}
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.2s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono text-lg font-semibold">
          {pct}%
        </div>
      </div>
      <div className="text-sm font-semibold">{skill.name}</div>
    </div>
  );
}
