import Reveal from "@/components/ui/Reveal";
import { softSkills, technicalSkills } from "@/data/skills";
import SkillRing from "./SkillRing";

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="eyebrow mb-4">Capabilities</div>
        <Reveal>
          <h2 className="mb-4 font-display text-h2 font-bold tracking-tight">Skills</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-xl leading-relaxed text-muted">
            As a beginner, I am building strong technical foundations while growing the soft skills that keep every project collaborative and effective.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {technicalSkills.map((skill, i) => (
              <Reveal key={skill.name} delay={i * 0.06}>
                <SkillRing skill={skill} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-white/[0.02] p-8 backdrop-blur-xl">
              <div className="mb-6 font-display text-xl">Soft Skills</div>
              <div className="grid gap-3 text-sm text-muted sm:grid-cols-2">
                {softSkills.map((skill) => (
                  <div key={skill} className="rounded-2xl border border-border bg-bg/60 px-4 py-3">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
