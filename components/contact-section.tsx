import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { site } from '@/lib/portfolio-data'
import { ContactForm } from '@/components/contact-form'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's connect"
            
            description="Have a question, an opportunity or a project idea? Send a message or reach out directly on GitHub or LinkedIn."
            
          />

          <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="brand-gradient-bg inline-flex h-12 items-center gap-2 rounded-xl px-5 font-semibold text-background transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email Me
              </a>
            </li>
            <li>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex h-12 items-center gap-2 rounded-xl px-5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60"
              >
                <FaGithub className="size-4" aria-hidden="true" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex h-12 items-center gap-2 rounded-xl px-5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60"
              >
                <FaLinkedinIn className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
