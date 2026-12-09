import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { site } from '@/lib/portfolio-data'

const socialLinks = [
  { label: 'GitHub profile', href: site.githubUrl, icon: FaGithub, external: true },
  { label: 'LinkedIn profile', href: site.linkedinUrl, icon: FaLinkedinIn, external: true },
  { label: 'Send an email', href: `mailto:${site.email}`, icon: Mail, external: false },
]

export function SocialLinks() {
  return (
    <ul className="flex items-center gap-3">
      {socialLinks.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-foreground"
          >
            <Icon className="size-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
