import { achievements } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function AchievementsSection() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            id="achievements-heading"
            eyebrow="Achievements"
            title="Competitions, practice and certifications"
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {achievements.map((achievement, index) => (
            <li key={achievement.title}>
              <Reveal delay={(index % 2) * 0.1} className="h-full">
                <article className="glass-card flex h-full gap-5 rounded-2xl p-6 transition-colors duration-300 hover:border-accent/50">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <achievement.icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-balance">{achievement.title}</h3>
                    <p className="mt-2 text-muted-foreground text-pretty">{achievement.detail}</p>
                    {achievement.tags && (
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics covered">
                        {achievement.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md bg-foreground/[0.05] px-2 py-0.5 font-mono text-xs text-muted-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
