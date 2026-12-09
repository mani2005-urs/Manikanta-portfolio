import { Check } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import type { Project } from '@/lib/portfolio-data'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, icon: Icon, technologies, highlights, repoUrl } = project

  return (
    <article className="glass-card group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="brand-gradient-bg grid size-12 shrink-0 place-items-center rounded-xl text-background transition-transform duration-300 group-hover:scale-105">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl font-semibold text-balance">{title}</h3>
          <p className="mt-2 text-muted-foreground text-pretty">{description}</p>
        </div>
      </div>

      <ul className="mt-6 space-y-2.5">
        {highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-sm text-foreground/85">
            <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
        {technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-md bg-foreground/[0.05] px-2.5 py-1 font-mono text-xs text-muted-foreground"
          >
            {technology}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${title} on GitHub`}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent/60 hover:text-accent"
        >
          <FaGithub className="size-4" aria-hidden="true" />
          View on GitHub
        </a>
      </div>
    </article>
  )
}
