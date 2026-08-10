"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { useCounter } from "@/hooks/useCounter";
import { aboutStats } from "@/data/misc";

function Stat({
  count,
  label,
  value: override,
}: {
  count: number;
  label: string;
  value?: string;
}) {
  const { ref, value } = useCounter(count);
  return (
    <div ref={ref} className="flex-1 border-r border-border pt-5 last:border-r-0">
      <div className="font-display text-3xl font-bold text-accent">
        {override ?? `${value}+`}
      </div>
      <div className="mt-1 text-xs text-muted">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-0.5 rounded-xl2 bg-gradient-to-br from-primary via-transparent to-accent opacity-50 blur-xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl2 border border-border bg-gradient-to-br from-card to-card-2">
                <Image
                  src="/images/profile.jpeg"
                  alt="Portrait of Surya T Shaji"
                  fill
                  className="object-cover opacity-90"
                />
              </div>
              <div className="mt-7 flex border-t border-border">
                {aboutStats.map((s) => (
                  <Stat key={s.label} count={s.count} label={s.label} value={s.value} />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="eyebrow mb-4">About Me</div>
            <h2 className="mb-4 font-display text-h2 font-bold leading-[1.05] tracking-tight">
              I build interfaces that think alongside the people using them.
            </h2>
            <p className="mb-4 leading-[1.85] text-muted">
              I am a 2026 Master of Computer Applications (MCA) graduate who bridges the gap
              between analytical rigor and creative design. My technical expertise is rooted
              in programming, algorithm development, and quantitative problem-solving.
            </p>
            <p className="mb-4 leading-[1.85] text-muted">
              Complementing my technical background, I founded and manage Draft by Sakhi, a
              digital design venture that allows me to apply a keen eye for aesthetics and
              user-centric layouts. Whether I am architecting logical solutions or designing
              digital media, I bring a detail-oriented and innovative approach to my work.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="glass rounded-2xl border border-border p-5">
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">
                  Education
                </h4>
                <p className="text-sm">MCA with a degree in B.Sc. Mathematics</p>
              </div>
              <div className="glass rounded-2xl border border-border p-5">
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">
                  Focus
                </h4>
                <p className="text-sm">Web Development &amp; Applied AI</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
