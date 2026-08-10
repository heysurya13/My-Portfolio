import Reveal from "@/components/ui/Reveal";
import { techStack } from "@/data/misc";

export default function TechStack() {
  return (
    <section id="techstack" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="eyebrow mb-4">Toolbox</div>
        <Reveal>
          <h2 className="mb-4 font-display text-h2 font-bold tracking-tight">Tech Stack</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-xl leading-relaxed text-muted">
            Grouped by where each tool actually earns its place.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map((cat, ci) => (
            <Reveal key={cat.category} delay={ci * 0.06}>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                {cat.category}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((item, ii) => (
                  <span
                    key={item}
                    style={{ animationDelay: `${ii * 0.3}s` }}
                    className="animate-float rounded-full border border-border bg-white/[0.02] px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_0_24px_rgba(6,182,212,0.35)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
