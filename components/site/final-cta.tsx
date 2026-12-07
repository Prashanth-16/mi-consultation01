'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import { Reveal } from './reveal'

export function FinalCta() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-15%', '15%'])

  return (
    <section
      ref={ref}
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-brand py-32 text-center text-brand-foreground md:py-44"
    >
      <motion.div style={{ y }} className="absolute -inset-y-24 inset-x-0 -z-20">
        <Image src="/images/cta-architecture.png" alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-brand/80 mix-blend-multiply" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 to-ink/60" />
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <h2 id="cta-title" className="font-serif text-4xl font-medium uppercase leading-[1.02] text-balance md:text-7xl">
            Your vision deserves the right partner.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-brand-foreground/85 md:text-lg">
            Whether you have an idea, a property, an investment opportunity or an existing business, let&apos;s explore
            what&apos;s possible together.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href="#contact"
            className="group mt-12 inline-flex items-center gap-3 rounded-full bg-background px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand transition-colors hover:bg-stone"
          >
            Let&apos;s Discuss Your Next Opportunity
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
