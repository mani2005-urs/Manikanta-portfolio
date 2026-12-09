import { site } from '@/lib/portfolio-data'
import { SocialLinks } from '@/components/social-links'

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-medium">Designed &amp; Built by {site.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}
