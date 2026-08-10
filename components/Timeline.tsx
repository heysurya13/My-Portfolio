import Reveal from "@/components/ui/Reveal";
import { timeline } from "@/data/timeline";

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="eyebrow mb-4">Journey</div>
        <Reveal>
          <h2 className="mb-4 font-display text-h2 font-bold tracking-tight">
            Experience Timeline
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Starting strong as a beginner, building focus, and learning fast with each project.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-16 max-w-3xl border-l border-border/0 pl-10">
          <div className="absolute left-2 top-0 h-full w-px bg-gradient-to-b from-primary via-accent to-secondary" />
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.08}>
              <div className="relative pb-14 last:pb-0">
                <div className="absolute -left-[42px] top-1 h-[17px] w-[17px] rounded-full border-2 border-accent bg-bg">
                  <div className="absolute inset-[3px] rounded-full bg-accent" />
                </div>
                <div className="mb-2 font-mono text-sm tracking-wide text-accent">
                  {t.year}
                </div>
                <div className="group rounded-2xl border border-border bg-white/[0.02] p-6 backdrop-blur-xl transition-all duration-300 hover:translate-x-2.5 hover:border-accent/40 hover:bg-white/[0.04]">
                  <h3 className="mb-2 font-display text-xl">{t.title}</h3>
                  <p className="max-h-0 overflow-hidden text-sm leading-relaxed text-muted transition-[max-height] duration-300 group-hover:max-h-32">
                    {t.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
