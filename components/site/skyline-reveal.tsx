'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'

export function SkylineReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const inset = useTransform(scrollYProgress, [0, 0.45], reduce ? ['0%', '0%'] : ['14%', '0%'])
  const clipPath = useTransform(inset, (v) => `inset(${v} ${v} ${v} ${v} round ${reduce ? 0 : 2}px)`)
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.25, 1])
  const textY = useTransform(scrollYProgress, [0.2, 0.6], reduce ? [0, 0] : [60, 0])
  const textOpacity = useTransform(scrollYProgress, [0.25, 0.5], [0, 1])

  return (
    <div ref={ref} className="relative bg-ink">
      <motion.div style={{ clipPath }} className="relative h-[80svh] overflow-hidden md:h-[110svh]">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image
            src="/images/hero-skyline.png"
            alt="Dubai skyline at dusk with a supertall tower, contemporary towers and palm trees"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/30" />
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl flex-col gap-4 px-6 pb-14 md:flex-row md:items-end md:justify-between lg:px-10"
        >
          <p className="max-w-3xl font-serif text-4xl leading-tight text-ink-foreground text-balance md:text-6xl">
            Every iconic skyline began as <em className="text-champagne">a single idea.</em>
          </p>
          <p className="eyebrow text-ink-foreground/70">Concept → Creation</p>
        </motion.div>
      </motion.div>
    </div>
  )
}
