'use client'

import { ArrowUpRight, Check, X } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { type Service, services } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { Reveal, SectionHeading } from './reveal'

export const INTEREST_EVENT = 'mi:interest'

export function selectInterest(interest: string) {
  window.dispatchEvent(new CustomEvent(INTEREST_EVENT, { detail: interest }))
}

function ServiceDialog({
  service,
  dialogRef,
}: {
  service: Service | null
  dialogRef: React.RefObject<HTMLDialogElement | null>
}) {
  const close = () => dialogRef.current?.close()
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="service-dialog-title"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[min(100%-2rem,56rem)] max-h-[90svh] overflow-y-auto bg-background p-0 text-foreground"
    >
      {service && (
        <div className="grid md:grid-cols-2">
          <div className="relative h-56 md:h-full">
            <Image src={service.image} alt={service.alt} fill sizes="(min-width: 768px) 28rem, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <span className="absolute bottom-5 left-6 font-serif text-6xl text-ink-foreground/90">{service.index}</span>
          </div>
          <div className="relative flex flex-col gap-6 p-8 md:p-10">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full border border-border text-ink hover:bg-stone"
            >
              <X className="size-4" />
            </button>
            <p className="eyebrow text-brand">Our Expertise</p>
            <h3 id="service-dialog-title" className="pr-10 font-serif text-3xl leading-tight uppercase md:text-4xl">
              {service.title}
            </h3>
            <p className="leading-relaxed text-muted-foreground">{service.short}</p>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {service.scope.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-ink">Ideal for: </span>
              {service.forWho}
            </p>
            <a
              href="#contact"
              onClick={() => {
                selectInterest(service.title)
                close()
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-foreground hover:bg-brand/85"
            >
              Enquire About This Service
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function Expertise() {
  const [active, setActive] = useState(0)
  const [selected, setSelected] = useState<Service | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const open = (service: Service) => {
    setSelected(service)
    requestAnimationFrame(() => dialogRef.current?.showModal())
  }

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="bg-stone py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Our Expertise" id="expertise-title" className="max-w-3xl">
            Six disciplines. <span className="italic text-brand">One partner.</span>
          </SectionHeading>
          <Reveal delay={0.15}>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              Explore each discipline to see how we guide a project from its first conversation to a growing,
              operating business.
            </p>
          </Reveal>
        </div>

        {/* Desktop: expanding panels */}
        <Reveal delay={0.1} className="mt-16 hidden h-[620px] gap-2 lg:flex">
          {services.map((service, i) => {
            const isActive = active === i
            return (
              <article
                key={service.id}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  'group relative overflow-hidden bg-ink text-ink-foreground transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isActive ? 'grow-[5]' : 'grow',
                )}
                style={{ flexBasis: 0 }}
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={cn(
                    'object-cover transition-all duration-1000',
                    isActive ? 'scale-100 opacity-80' : 'scale-110 opacity-45 grayscale',
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <span
                  className={cn(
                    'absolute top-6 left-6 font-serif text-2xl transition-colors',
                    isActive ? 'text-brand' : 'text-ink-foreground/60',
                  )}
                >
                  {service.index}
                </span>

                <h3
                  className={cn(
                    'absolute bottom-8 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap font-serif text-sm uppercase tracking-[0.2em] transition-opacity duration-300 [writing-mode:vertical-rl]',
                    isActive ? 'opacity-0' : 'opacity-100 delay-300',
                  )}
                  aria-hidden={isActive}
                >
                  {service.title}
                </h3>

                <div
                  className={cn(
                    'absolute inset-x-0 bottom-0 flex flex-col gap-4 p-8 transition-all duration-500',
                    isActive ? 'translate-y-0 opacity-100 delay-200' : 'pointer-events-none translate-y-6 opacity-0',
                  )}
                >
                  <h3 className="max-w-md font-serif text-4xl leading-tight uppercase">{service.title}</h3>
                  <p className="max-w-md leading-relaxed text-ink-foreground/80">{service.short}</p>
                  <p className="text-sm text-champagne">{service.scope.slice(0, 4).join(' · ')}</p>
                  <button
                    type="button"
                    onClick={() => open(service)}
                    tabIndex={isActive ? 0 : -1}
                    className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-ink-foreground/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-brand hover:bg-brand"
                  >
                    Explore Service
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
                {!isActive && (
                  <button
                    type="button"
                    className="absolute inset-0"
                    aria-label={`Show ${service.title}`}
                    onClick={() => setActive(i)}
                  />
                )}
              </article>
            )
          })}
        </Reveal>

        {/* Mobile & tablet: cards */}
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:hidden">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 2) * 0.08}>
              <li className="relative flex h-96 flex-col justify-end overflow-hidden bg-ink text-ink-foreground">
                <Image src={service.image} alt={service.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <div className="relative flex flex-col gap-3 p-6">
                  <span className="font-serif text-xl text-brand">{service.index}</span>
                  <h3 className="font-serif text-2xl leading-tight uppercase">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-foreground/80">{service.short}</p>
                  <button
                    type="button"
                    onClick={() => open(service)}
                    className="mt-2 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink-foreground"
                  >
                    Explore Service
                    <ArrowUpRight className="size-4 text-brand" aria-hidden="true" />
                  </button>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>

      <ServiceDialog service={selected} dialogRef={dialogRef} />
    </section>
  )
}
