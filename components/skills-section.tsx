import { skillCategories } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills"
            title="Tools and technologies I work with"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.05}>
              <section
                aria-labelledby={`skill-${index}`}
                className="glass-card h-full rounded-2xl p-6 transition-colors duration-300 hover:border-primary/50"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-lg bg-primary/15 text-accent">
                    <category.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 id={`skill-${index}`} className="font-semibold">
                    {category.title}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} list`}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-foreground/[0.03] px-3 py-1 text-sm text-foreground/90 transition-colors hover:border-accent/50"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
