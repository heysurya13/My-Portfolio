"use client";

import Reveal from "@/components/ui/Reveal";
import { useCounter } from "@/hooks/useCounter";
import { achievements, certifications } from "@/data/misc";

function AchieveItem({ count, suffix, label }: { count: number; suffix?: string; label: string }) {
  const { ref, value } = useCounter(count, 1600);
  return (
    <div ref={ref} className="bg-bg px-5 py-11 text-center">
      <div className="bg-gradient-to-br from-accent to-secondary bg-clip-text font-display text-5xl font-extrabold text-transparent">
        {value}
        {suffix}
      </div>
      <div className="mt-2 text-sm text-muted">{label}</div>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="eyebrow mb-4">Track Record</div>
        <Reveal>
          <h2 className="mb-4 font-display text-h2 font-bold tracking-tight">Achievements</h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.06}>
              <AchieveItem {...a} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-border bg-white/[0.02] p-8 backdrop-blur-xl">
          <h3 className="mb-6 font-display text-2xl">Certifications</h3>
          <div className="grid gap-3 text-sm text-muted">
            {certifications.map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-bg/60 px-4 py-3">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
