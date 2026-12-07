'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  delay = 0,
  className,
  y = 32,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  children,
  id,
  tone = 'dark',
  className,
}: {
  eyebrow: string
  children: ReactNode
  id: string
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <div className={className}>
      <Reveal>
        <p className={`eyebrow mb-6 flex items-center gap-4 ${tone === 'light' ? 'text-champagne' : 'text-brand'}`}>
          <span className="h-px w-10 bg-brand" aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={`font-serif text-4xl font-medium uppercase leading-[1.02] tracking-tight text-balance md:text-6xl ${
            tone === 'light' ? 'text-ink-foreground' : 'text-ink'
          }`}
        >
          {children}
        </h2>
      </Reveal>
    </div>
  )
}
