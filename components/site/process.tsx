'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useState } from 'react'
import { stages } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: pinRef.current,
              start: 'top top',
              end: () => `+=${Math.round(Math.max(1200, Math.min(2400, window.innerHeight * 2.2)))}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => setActive(Math.min(stages.length - 1, Math.floor(self.progress * stages.length))),
            },
          },
        )
      })
      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  const current = stages[active]

  return (
    <section
      id="approach"
      ref={sectionRef}
      aria-labelledby="approach-title"
      className="relative bg-ink text-ink-foreground"
    >
      <div ref={pinRef} className="relative flex flex-col overflow-hidden py-24 lg:min-h-svh lg:justify-center lg:pt-28 lg:pb-16">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 font-serif text-[28rem] leading-none text-ink-foreground/[0.04] lg:block"
          key={current.index}
        >
          {current.index}
        </span>

        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4 text-champagne">
              <span className="h-px w-10 bg-brand" aria-hidden="true" />
              Our Approach
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="approach-title"
              className="max-w-4xl font-serif text-4xl font-medium uppercase leading-[1.02] tracking-tight text-balance md:text-6xl"
            >
              One partner. From concept <span className="italic text-brand">to growth.</span>
            </h2>
          </Reveal>

          {/* Desktop scroll-driven journey */}
          <div className="mt-12 hidden lg:block xl:mt-20">
            <div className="relative h-px w-full bg-ink-foreground/15">
              <div ref={lineRef} className="absolute inset-0 origin-left bg-brand" />
            </div>
            <ol className="grid grid-cols-5 gap-8">
              {stages.map((stage, i) => {
                const reached = i <= active
                return (
                  <li key={stage.index} className="relative pt-10" aria-current={i === active ? 'step' : undefined}>
                    <span
                      className={cn(
                        'absolute -top-2 left-0 size-4 rounded-full border-2 transition-colors duration-500',
                        reached ? 'border-brand bg-brand' : 'border-ink-foreground/30 bg-ink',
                      )}
                      aria-hidden="true"
                    />
                    <p
                      className={cn(
                        'font-serif text-5xl transition-colors duration-500',
                        reached ? 'text-brand' : 'text-ink-foreground/25',
                      )}
                    >
                      {stage.index}
                    </p>
                    <h3
                      className={cn(
                        'mt-4 font-serif text-2xl uppercase tracking-wide transition-colors duration-500',
                        reached ? 'text-ink-foreground' : 'text-ink-foreground/40',
                      )}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={cn(
                        'mt-3 text-sm leading-relaxed transition-all duration-500',
                        i === active ? 'text-ink-foreground/85' : 'text-ink-foreground/35',
                      )}
                    >
                      {stage.text}
                    </p>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Mobile vertical journey */}
          <ol className="mt-14 flex flex-col lg:hidden">
            {stages.map((stage, i) => (
              <Reveal key={stage.index} delay={i * 0.05}>
                <li className="relative flex gap-6 border-l border-ink-foreground/15 pb-10 pl-8 last:pb-0">
                  <span className="absolute top-1 -left-[7px] size-3.5 rounded-full bg-brand" aria-hidden="true" />
                  <div>
                    <p className="font-serif text-3xl text-brand">{stage.index}</p>
                    <h3 className="mt-2 font-serif text-2xl uppercase">{stage.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-foreground/75">{stage.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
