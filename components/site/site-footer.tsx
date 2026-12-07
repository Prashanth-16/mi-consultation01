import { contact, navLinks } from '@/lib/site-content'
import { Logo } from './logo'

const socials = [
  { label: 'LinkedIn', href: contact.social.linkedin },
  { label: 'Instagram', href: contact.social.instagram },
  { label: 'YouTube', href: contact.social.youtube },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-6 font-serif text-2xl leading-snug text-ink-foreground/85">
              We build opportunities. We develop businesses. We create growth.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm text-ink-foreground/70">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-ink-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3 text-sm text-ink-foreground/70">
            <a href={contact.phoneHref} className="hover:text-ink-foreground">
              {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="hover:text-ink-foreground">
              {contact.email}
            </a>
            <span>{contact.address}</span>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-6 border-t border-ink-foreground/10 pt-8 text-xs text-ink-foreground/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} MI Consultation. India <span className="text-brand">•</span> Dubai{' '}
            <span className="text-brand">•</span> UAE <span className="text-brand">•</span> GCC
          </p>
          <ul className="flex gap-6">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="eyebrow hover:text-ink-foreground">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
