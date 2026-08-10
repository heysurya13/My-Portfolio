"use client";

import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";

function ServicePanel({ num, title, description }: { num: string; title: string; description: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    const glow = glowRef.current;
    if (!el || !glow) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
    glow.style.left = `${e.clientX - rect.left - 90}px`;
    glow.style.top = `${e.clientY - rect.top - 90}px`;
    glow.style.opacity = "0.35";
  };

  const onMouseLeave = () => {
    const el = ref.current;
    const glow = glowRef.current;
    if (!el || !glow) return;
    el.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
    glow.style.opacity = "0";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative overflow-hidden rounded-3xl border border-border bg-white/[0.02] p-8 backdrop-blur-xl transition-[border-color,box-shadow,transform] duration-300 hover:border-secondary/45 hover:shadow-[0_20px_60px_-20px_rgba(79,70,229,0.5)]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute h-[180px] w-[180px] rounded-full bg-[radial-gradient(circle,#4F46E5,transparent_70%)] opacity-0 transition-opacity duration-300"
      />
      <div className="mb-6 font-mono text-xs text-muted">{num}</div>
      <h3 className="mb-2.5 font-display text-xl">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="eyebrow mb-4">What I Do</div>
        <Reveal>
          <h2 className="mb-4 font-display text-h2 font-bold tracking-tight">Services</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-xl leading-relaxed text-muted">
            Where I can be most useful to your project.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.06}>
              <ServicePanel {...s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
