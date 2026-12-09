import { Check } from 'lucide-react'
import {
  aboutFacts,
  aboutHighlights,
  focusAreas,
  introduction,
} from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5 lg:gap-16">
        <Reveal className="lg:col-span-3">
          <SectionHeading id="about-heading" eyebrow="About" title="Software engineering with an AI/ML focus" />
          <p className="mt-8 text-lg leading-relaxed text-pretty text-foreground/90">{introduction}</p>
          <ul className="mt-8 space-y-4">
            {aboutHighlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-muted-foreground">
                <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-2">
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Focus areas</h3>
            <ul className="mt-5 space-y-4">
              {focusAreas.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="brand-gradient-bg grid size-10 place-items-center rounded-lg text-background">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-medium">{label}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-8 space-y-4 border-t border-border pt-6">
              {aboutFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                  <dd className="mt-1 font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
