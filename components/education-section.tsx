import { GraduationCap } from 'lucide-react'
import { education } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-heading" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading id="education-heading" eyebrow="Education" title="Academic background" />
        </Reveal>

        <ol className="mt-12 space-y-5">
          {education.map((entry, index) => (
            <li key={entry.degree}>
              <Reveal delay={index * 0.08}>
                <article className="glass-card flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div className="flex gap-4">
                    <span className="brand-gradient-bg grid size-12 shrink-0 place-items-center rounded-xl text-background">
                      <GraduationCap className="size-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-balance">{entry.degree}</h3>
                      <p className="mt-1 text-muted-foreground">{entry.institution}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:text-right">
                    {entry.period && <span className="text-foreground/85">{entry.period}</span>}
                    <span className="font-medium text-accent">{entry.detail}</span>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
