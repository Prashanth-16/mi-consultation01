'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import { selectInterest } from './expertise'
import { Reveal } from './reveal'

export function LandOpportunity() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-12%', '12%'])
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1.1, 1.1] : [1.25, 1.05])

  return (
    <section
      id="land"
      ref={ref}
      aria-labelledby="land-title"
      className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-ink py-28 text-ink-foreground"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
        <Image
          src="/images/land-masterplan.png"
          alt="Aerial view of a coastal resort masterplan with villas, lagoons and landscaped grounds at sunset"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4 text-champagne">
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              Land &amp; Property Opportunities
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="land-title"
              className="font-serif text-4xl font-medium uppercase leading-[1.02] tracking-tight text-balance md:text-6xl"
            >
              Have land? Have an idea? <span className="italic text-brand">Let&apos;s build its potential.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-foreground/80 md:text-lg">
              We help landowners and investors discover the right opportunities for their properties. From unique
              concept creation and market feasibility to investment planning and development coordination, we help
              unlock the full potential of every opportunity.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-champagne">
              {['Concept creation', 'Market feasibility', 'Investment planning', 'Development coordination'].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.28}>
            <a
              href="#contact"
              onClick={() => selectInterest('Land Utilisation & Unique Concepts')}
              className="group mt-12 inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-foreground hover:bg-brand/85"
            >
              Explore Development Opportunities
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
