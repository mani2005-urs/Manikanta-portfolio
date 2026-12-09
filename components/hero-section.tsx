import { ArrowRight, Download, MapPin } from 'lucide-react'
import { site } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SocialLinks } from '@/components/social-links'
import { TypingText } from '@/components/typing-text'

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="flex min-h-svh items-center px-6 pt-24 pb-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <p className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-muted-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {site.title}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1
            id="hero-heading"
            className="mt-6 max-w-4xl text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="brand-gradient-text">{site.name}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 min-h-9 text-2xl font-semibold sm:text-3xl">
            <TypingText words={site.typingWords} />
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-6 max-w-2xl text-lg font-medium text-foreground/90 text-pretty">
            {site.heroTagline}
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty">
            {site.heroSummary}
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="brand-gradient-bg inline-flex h-12 items-center gap-2 rounded-xl px-6 font-semibold text-background transition-transform duration-300 hover:-translate-y-0.5"
            >
              View My Projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={site.resumeUrl}
              download
              className="glass-card inline-flex h-12 items-center gap-2 rounded-xl px-6 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60"
            >
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="glass-card inline-flex h-12 items-center rounded-xl px-6 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <SocialLinks />
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 text-accent" aria-hidden="true" />
              {site.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
