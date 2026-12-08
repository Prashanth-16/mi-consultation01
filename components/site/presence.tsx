'use client'

import { useReducedMotion } from 'framer-motion'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Component, type ReactNode, useEffect, useRef, useState } from 'react'
import { supportsWebGL } from '@/lib/webgl'
import { Reveal, SectionHeading } from './reveal'

function GlobeFallback() {
  return (
    <div className="relative flex size-full items-center justify-center p-6">
      <div className="relative size-full overflow-hidden rounded-full border border-ink-foreground/15 bg-ink shadow-2xl">
        <Image
          src="/images/cta-architecture.png"
          alt="Architectural view representing MI Consultation across India, Dubai, the UAE and the GCC"
          fill
          sizes="(min-width: 1024px) 512px, 90vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/75" />
        <div className="pointer-events-none absolute inset-4 rounded-full border border-brand/35" aria-hidden="true" />
        <div className="relative z-10 flex size-full flex-col items-center justify-center p-8 text-center">
          <p className="eyebrow text-champagne">Regional Corridor</p>
          <p className="mt-3 font-serif text-3xl uppercase tracking-wide text-ink-foreground md:text-4xl">
            India <span className="text-brand">↔</span> GCC
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.22em] text-ink-muted">
            Mumbai · Delhi · Dubai · Riyadh · Doha
          </p>
        </div>
      </div>
    </div>
  )
}

class GlobeErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

const GlobeScene = dynamic(() => import('./globe-scene'), {
  ssr: false,
  loading: () => <GlobeFallback />,
})

const regions = [
  {
    name: 'India',
    tagline: 'Opportunities. Development. Business Growth.',
    image: '/images/presence-india.png',
    alt: 'India Gate in New Delhi at golden sunset',
  },
  {
    name: 'Dubai, UAE & GCC',
    tagline: 'Strategic Partnerships. Investment. International Expansion.',
    image: '/images/presence-dubai.png',
    alt: 'Downtown Dubai skyline at blue hour',
  },
]

export function Presence() {
  const reduce = useReducedMotion() ?? false
  const ref = useRef<HTMLDivElement>(null)
  const [webgl, setWebgl] = useState<boolean | null>(null)
  const [inView, setInView] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    setWebgl(supportsWebGL())
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting)
        if (e.isIntersecting) setHasEntered(true)
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section aria-labelledby="presence-title" className="overflow-hidden bg-ink py-24 text-ink-foreground md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <SectionHeading eyebrow="Our Presence" id="presence-title" tone="light">
            Two regions. <span className="italic text-brand">One connected vision.</span>
          </SectionHeading>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md leading-relaxed text-ink-foreground/75">
              Bridging India and the Gulf with local market understanding, partnerships and investment insight on both
              sides of the Arabian Sea.
            </p>
          </Reveal>
        </div>
        <div ref={ref} className="relative mx-auto aspect-square w-full max-w-lg">
          {webgl && hasEntered ? (
            <GlobeErrorBoundary fallback={<GlobeFallback />}>
              <GlobeScene reduceMotion={reduce} active={inView} />
            </GlobeErrorBoundary>
          ) : (
            <GlobeFallback />
          )}
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-4 px-6 md:grid-cols-2 lg:px-10">
        {regions.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.1}>
            <article className="group relative flex h-80 items-end overflow-hidden md:h-96">
              <Image
                src={r.image}
                alt={r.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="relative w-full p-8">
                <h3 className="font-serif text-3xl uppercase tracking-wide md:text-4xl">{r.name}</h3>
                <span className="my-4 block h-px w-16 bg-brand transition-all duration-700 group-hover:w-32" />
                <p className="text-sm text-ink-foreground/80">{r.tagline}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
