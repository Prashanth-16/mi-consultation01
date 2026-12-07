'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'
import { Reveal, SectionHeading } from './reveal'

export function About() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const backY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  const frontY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [140, -120])

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="relative overflow-hidden bg-background py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-6 lg:pt-10">
          <SectionHeading eyebrow="About MI Consultation" id="about-title">
            We see the potential behind <span className="italic text-brand">every opportunity.</span>
          </SectionHeading>

          <Reveal delay={0.15} className="mt-10 flex max-w-xl flex-col gap-5 text-base leading-relaxed text-muted-foreground">
            <p>
              MI Consultation is a strategic business and development consultancy helping individuals, investors,
              landowners and organisations transform ideas and opportunities into successful ventures.
            </p>
            <p>
              From concept creation and feasibility studies to development planning, branding, market launch and
              business growth, we provide end-to-end guidance and execution support.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="mt-12 border-l-2 border-brand pl-6">
            <p className="font-serif text-2xl leading-snug text-ink md:text-3xl">
              One Vision. Multiple Opportunities. Complete Development Support.
            </p>
          </Reveal>

          <Reveal delay={0.3} className="mt-12">
            <p className="eyebrow mb-4 text-muted-foreground">We work with</p>
            <ul className="flex flex-wrap gap-2">
              {['Founders with an idea', 'Landowners', 'Investors', 'Existing businesses', 'Hospitality owners'].map(
                (who) => (
                  <li key={who} className="rounded-full border border-border px-4 py-2 text-sm text-ink">
                    {who}
                  </li>
                ),
              )}
            </ul>
          </Reveal>
        </div>

        <div className="relative h-[520px] md:h-[680px] lg:col-span-6">
          <motion.div style={{ y: backY }} className="absolute top-0 right-0 h-[72%] w-[82%] overflow-hidden">
            <Image
              src="/images/about-villa.png"
              alt="Contemporary luxury villa with floor-to-ceiling glass and an infinity pool at golden hour"
              fill
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            style={{ y: frontY }}
            className="absolute bottom-0 left-0 h-[48%] w-[56%] overflow-hidden border-8 border-background shadow-2xl"
          >
            <Image
              src="/images/about-model.png"
              alt="White architectural scale model of a mixed-use development under dramatic lighting"
              fill
              sizes="(min-width: 1024px) 28vw, 56vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute right-0 bottom-6 hidden max-w-[38%] text-right md:block">
            <p className="eyebrow text-brand">Idea</p>
            <p className="mt-1 font-serif text-lg italic text-muted-foreground">becomes model, becomes place.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
