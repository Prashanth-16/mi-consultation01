import { reasons } from '@/lib/site-content'
import { Reveal, SectionHeading } from './reveal'

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="bg-stone py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="Why Choose Us" id="why-title" className="max-w-3xl">
          Built for those who <span className="italic text-brand">build.</span>
        </SectionHeading>
        <ul className="mt-16 grid gap-x-12 md:grid-cols-2">
          {reasons.map((r, i) => (
            <li key={r.title} className="border-t border-ink/15">
              <Reveal delay={(i % 2) * 0.08} y={20}>
                <div className="group flex gap-6 py-8">
                  <span className="mt-2 h-px w-6 shrink-0 bg-brand transition-all duration-500 group-hover:w-12" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-2xl text-ink">{r.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{r.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
