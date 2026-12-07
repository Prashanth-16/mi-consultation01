'use client'

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import Image from 'next/image'
import { useRef, type PointerEvent } from 'react'
import { founder } from '@/lib/site-content'
import { Reveal } from './reveal'

export function Founder() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40])
  const numeralY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80])

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  const { education, previousRoles, achievements } = founder.credentials
  const credentialGroups = [
    { label: 'Education', items: education ? [education] : [] },
    { label: 'Previous roles', items: previousRoles },
    { label: 'Achievements', items: achievements },
  ].filter((g) => g.items.length > 0)

  return (
    <section
      id="founder"
      ref={sectionRef}
      aria-labelledby="founder-title"
      className="relative overflow-hidden bg-ink py-24 text-ink-foreground md:py-36"
    >
      <motion.span
        aria-hidden="true"
        style={{ y: numeralY }}
        className="pointer-events-none absolute -right-6 top-10 select-none font-serif text-[14rem] leading-none text-ink-foreground/[0.04] md:text-[22rem]"
      >
        {founder.experienceYears}
      </motion.span>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-5" style={{ perspective: 1200 }}>
          <motion.div
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative mx-auto max-w-md"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 border border-brand"
              style={{ transform: 'translate3d(20px, 20px, -40px)' }}
            />
            <motion.div
              initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
              animate={inView || reduce ? { clipPath: 'inset(0% 0 0 0)' } : undefined}
              transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
              className="relative aspect-[4/5] overflow-hidden bg-ink-muted/20"
            >
              <motion.div style={{ y: imageY }} className="absolute -inset-y-12 inset-x-0">
                <Image
                  src={founder.portrait}
                  alt={founder.portraitAlt}
                  fill
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover object-[50%_25%]"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent"
              />
            </motion.div>
            <div
              className="absolute -bottom-8 -left-4 bg-brand px-6 py-5 text-brand-foreground shadow-2xl md:-left-10"
              style={{ transform: 'translateZ(60px)' }}
            >
              <p className="font-serif text-5xl leading-none">{founder.experienceYears}</p>
              <p className="eyebrow mt-2 max-w-[10rem] leading-relaxed">{founder.experienceLabel}</p>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4 text-champagne">
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              The Founder
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="founder-title"
              className="font-serif text-5xl font-medium uppercase leading-[0.95] tracking-tight text-balance md:text-7xl"
            >
              {founder.name.split(' ')[0]} <span className="italic text-brand">{founder.name.split(' ').slice(1).join(' ')}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="eyebrow mt-5 text-ink-muted">{founder.designation}</p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex max-w-xl flex-col gap-5 text-base leading-relaxed text-ink-foreground/75">
            {founder.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.28}>
            <blockquote className="mt-10 max-w-xl border-l border-brand pl-6 font-serif text-2xl italic leading-snug text-ink-foreground md:text-3xl">
              {`“${founder.quote}”`}
            </blockquote>
          </Reveal>

          {credentialGroups.length > 0 && (
            <Reveal delay={0.34}>
              <dl className="mt-12 grid gap-8 border-t border-ink-foreground/10 pt-8 sm:grid-cols-3">
                {credentialGroups.map((g) => (
                  <div key={g.label}>
                    <dt className="eyebrow text-champagne">{g.label}</dt>
                    {g.items.map((item) => (
                      <dd key={item} className="mt-2 text-sm leading-relaxed text-ink-foreground/75">
                        {item}
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
