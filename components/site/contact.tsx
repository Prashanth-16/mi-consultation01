'use client'

import { ArrowRight, AtSign, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useActionState, useEffect, useState } from 'react'
import { type ContactState, submitEnquiry } from '@/app/actions'
import { contact, services, socialLinks, whatsappLink } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { INTEREST_EVENT } from './expertise'
import { Reveal, SectionHeading } from './reveal'

const initial: ContactState = { status: 'idle', message: '' }
const interests = [...services.map((s) => s.title), 'Investment Opportunity', 'Other']

const fieldClass =
  'w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base text-ink placeholder:text-muted-foreground/70 focus:border-brand focus:ring-0 focus:outline-none transition-colors'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-2 text-sm text-brand">
      {message}
    </p>
  )
}

function formatSocialValue(label: string, href: string, display?: string) {
  if (display) return display
  if (label === 'Instagram') {
    const slug = href.replace(/\/+$/, '').split('/').pop()
    return slug ? `@${slug}` : href
  }
  return href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '')
}

export function Contact() {
  const [state, action, pending] = useActionState(submitEnquiry, initial)
  const [interest, setInterest] = useState('')

  useEffect(() => {
    const onInterest = (e: Event) => setInterest((e as CustomEvent<string>).detail)
    window.addEventListener(INTEREST_EVENT, onInterest)
    return () => window.removeEventListener(INTEREST_EVENT, onInterest)
  }, [])

  const whatsapp = whatsappLink()
  const details: { icon: typeof Phone; label: string; value: string; href?: string; external?: boolean }[] = [
    ...contact.phones.map((p) => ({ icon: Phone, label: p.region, value: p.display, href: p.href })),
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: Globe, label: 'Website', value: contact.website, href: contact.websiteHref, external: true },
    ...socialLinks.map((s) => ({
      icon: AtSign,
      label: s.label,
      value: formatSocialValue(s.label, s.href, s.display),
      href: s.href,
      external: true,
    })),
    ...(contact.address ? [{ icon: MapPin, label: 'Office', value: contact.address }] : []),
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-background py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Contact" id="contact-title">
            Start the <span className="italic text-brand">conversation.</span>
          </SectionHeading>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-md leading-relaxed text-muted-foreground">
              Tell us about your idea, property or business. We respond to every enquiry personally.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <dl className="mt-12 flex flex-col">
              {details.map(({ icon: Icon, label, value, href, external }) => (
                <div key={label} className="flex items-start gap-5 border-t border-border py-5">
                  <Icon className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" strokeWidth={1.5} />
                  <div>
                    <dt className="eyebrow text-muted-foreground">{label}</dt>
                    <dd className="mt-1 text-ink">
                      {href ? (
                        <a
                          href={href}
                          className="hover:text-brand"
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-3 rounded-full border border-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-ink-foreground"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form action={action} noValidate className="flex flex-col gap-8 bg-stone p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="eyebrow text-muted-foreground">
                  Full name *
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  aria-invalid={Boolean(state.errors?.name)}
                  aria-describedby={state.errors?.name ? 'name-error' : undefined}
                  className={fieldClass}
                />
                <FieldError id="name-error" message={state.errors?.name} />
              </div>
              <div>
                <label htmlFor="email" className="eyebrow text-muted-foreground">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={200}
                  aria-invalid={Boolean(state.errors?.email)}
                  aria-describedby={state.errors?.email ? 'email-error' : undefined}
                  className={fieldClass}
                />
                <FieldError id="email-error" message={state.errors?.email} />
              </div>
              <div>
                <label htmlFor="phone" className="eyebrow text-muted-foreground">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={20}
                  aria-invalid={Boolean(state.errors?.phone)}
                  aria-describedby={state.errors?.phone ? 'phone-error' : undefined}
                  className={fieldClass}
                />
                <FieldError id="phone-error" message={state.errors?.phone} />
              </div>
              <div>
                <label htmlFor="interest" className="eyebrow text-muted-foreground">
                  Area of interest *
                </label>
                <select
                  id="interest"
                  name="interest"
                  required
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  aria-invalid={Boolean(state.errors?.interest)}
                  aria-describedby={state.errors?.interest ? 'interest-error' : undefined}
                  className={cn(fieldClass, 'cursor-pointer')}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {interests.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
                <FieldError id="interest-error" message={state.errors?.interest} />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="eyebrow text-muted-foreground">
                Tell us about your vision *
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                maxLength={2000}
                aria-invalid={Boolean(state.errors?.message)}
                aria-describedby={state.errors?.message ? 'message-error' : undefined}
                className={cn(fieldClass, 'resize-none')}
              />
              <FieldError id="message-error" message={state.errors?.message} />
            </div>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="company_website">Leave this field empty</label>
              <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p
                role="status"
                aria-live="polite"
                className={cn('text-sm', state.status === 'success' ? 'text-ink' : 'text-brand')}
              >
                {state.message}
              </p>
              <button
                type="submit"
                disabled={pending}
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-foreground transition-colors hover:bg-brand/85 disabled:opacity-60"
              >
                {pending ? 'Sending…' : 'Send Enquiry'}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
