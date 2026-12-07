'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { LOADER_DURATION } from './loader'

const HeroScene = dynamic(() => import('./hero-scene'), { ssr: false })

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

const ease = [0.22, 1, 0.36, 1] as const

function SplitLine({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-1 ${className ?? ''}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="block">
        {text.split(' ').map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="mr-[0.22em] inline-block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: delay + i * 0.08, ease }}
          >
            {word}
          </motion.span>
        ))}
      </span>
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion() ?? false
  const sectionRef = useRef<HTMLElement>(null)
  const [webgl, setWebgl] = useState<boolean | null>(null)
  const [inView, setInView] = useState(true)
  const base = reduce ? 0 : LOADER_DURATION + 0.1

  useEffect(() => {
    setWebgl(supportsWebGL())
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-ink-foreground"
    >
      <div className="absolute inset-0 -z-20">
        {webgl === false && (
          <Image
            src="/images/about-model.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-70"
          />
        )}
        {webgl && <HeroScene reduceMotion={reduce} active={inView} startDelay={base} />}
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/20 lg:bg-gradient-to-r lg:from-ink lg:via-ink/60 lg:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pt-32 pb-16 lg:justify-center lg:px-10 lg:pb-24">
        <motion.span
          className="eyebrow mb-8 flex items-center gap-4 text-champagne"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: base, duration: 1 }}
        >
          <motion.span
            className="h-px w-12 origin-left bg-brand"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: base, duration: 1, ease }}
          />
          Business &amp; Development Consultancy
        </motion.span>

        <h1
          id="hero-title"
          className="max-w-4xl font-serif text-5xl font-medium uppercase leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl"
        >
          <SplitLine text="From ideas" delay={base + 0.1} />
          <SplitLine text="to iconic" delay={base + 0.3} />
          <SplitLine text="creations" delay={base + 0.5} className="italic text-brand" />
        </h1>

        <motion.p
          className="mt-8 max-w-xl text-base leading-relaxed text-ink-foreground/80 md:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: base + 0.9, duration: 0.9, ease }}
        >
          We transform opportunities into successful businesses, developments and destinations across India and the
          GCC.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: base + 1.1, duration: 0.9, ease }}
        >
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-foreground transition-colors hover:bg-brand/85"
          >
            Discuss Your Vision
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <a
            href="#expertise"
            className="inline-flex items-center justify-center rounded-full border border-ink-foreground/35 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-foreground transition-colors hover:border-ink-foreground hover:bg-ink-foreground/5"
          >
            Explore Our Expertise
          </a>
        </motion.div>
      </div>

      <motion.div
        className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-ink-foreground/10 px-6 py-6 lg:px-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: base + 1.4, duration: 1 }}
      >
        <p className="eyebrow text-ink-foreground/70">
          India <span className="text-brand">•</span> Dubai <span className="text-brand">•</span> UAE{' '}
          <span className="text-brand">•</span> GCC
        </p>
        <a href="#about" className="eyebrow hidden items-center gap-3 text-ink-foreground/70 hover:text-ink-foreground sm:flex">
          Scroll
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  )
}
