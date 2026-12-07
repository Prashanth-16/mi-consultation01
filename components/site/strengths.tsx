import {
  Building2,
  ConciergeBell,
  Gem,
  Handshake,
  LineChart,
  Network,
  PiggyBank,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { strengths } from '@/lib/site-content'
import { Reveal, SectionHeading } from './reveal'

const icons: LucideIcon[] = [ConciergeBell, TrendingUp, Network, Handshake, Users, PiggyBank, Gem, LineChart, Building2]

export function Strengths() {
  return (
    <section aria-labelledby="strengths-title" className="bg-background py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Core Strengths" id="strengths-title">
            Experience that <span className="italic text-brand">creates value.</span>
          </SectionHeading>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-sm leading-relaxed text-muted-foreground">
              Operational depth and commercial discipline, brought to every project we guide.
            </p>
          </Reveal>
        </div>
        <ul className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          {strengths.map((s, i) => {
            const Icon = icons[i]
            return (
              <li key={s} className="border-r border-b border-border">
                <Reveal delay={(i % 3) * 0.06} y={16} className="h-full">
                  <div className="group flex h-full min-h-44 flex-col justify-between gap-8 p-7 transition-colors duration-500 hover:bg-ink">
                    <Icon
                      className="size-6 text-brand transition-transform duration-500 group-hover:-translate-y-1"
                      aria-hidden="true"
                      strokeWidth={1.5}
                    />
                    <h3 className="font-serif text-xl leading-snug text-ink transition-colors duration-500 group-hover:text-ink-foreground">
                      {s}
                    </h3>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
