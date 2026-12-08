import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { Expertise } from '@/components/site/expertise'
import { FinalCta } from '@/components/site/final-cta'
import { Founder } from '@/components/site/founder'
import { Hero } from '@/components/site/hero'
import { LandOpportunity } from '@/components/site/land-opportunity'
import { Loader } from '@/components/site/loader'
import { Presence } from '@/components/site/presence'
import { Process } from '@/components/site/process'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { SkylineReveal } from '@/components/site/skyline-reveal'
import { Strengths } from '@/components/site/strengths'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import { WhyUs } from '@/components/site/why-us'

export default function Page() {
  return (
    <>
      <Loader />
      <SiteHeader />
      <main>
        <Hero />
        <SkylineReveal />
        <About />
        <Founder />
        <Expertise />
        <Process />
        <LandOpportunity />
        <Strengths />
        <Presence />
        <WhyUs />
        <FinalCta />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  )
}
