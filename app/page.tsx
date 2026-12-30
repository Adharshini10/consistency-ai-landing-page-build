import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Roadmap } from '@/components/roadmap'
import { Schedule } from '@/components/schedule'
import { Philosophy } from '@/components/philosophy'
import { Registration } from '@/components/registration'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'
import { Bridge } from '@/components/fx'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Bridge
          label="The idea"
          segments={[
            { text: 'Every developer starts somewhere.' },
            {
              text: 'The difference is not how quickly you begin, but how consistently you keep going.',
              className: 'text-primary',
            },
          ]}
        />
        <About />
        <Roadmap />
        <Schedule />
        <Philosophy />
        <Registration />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
