'use client'

import { motion } from 'motion/react'
import { Reveal, SectionHeading, fadeUp, stagger } from '@/components/reveal'
import { ScrollRevealText } from '@/components/fx'

const principles = [
  { title: 'Start small.', note: 'A single lesson a day is enough to begin.' },
  { title: 'Practice regularly.', note: 'Writing code is how concepts become skills.' },
  { title: 'Learn from mistakes.', note: 'Every error is feedback pointing to the next step.' },
  { title: 'Improve through repetition.', note: 'Revisiting problems makes the thinking sharper.' },
  {
    title: 'Stay consistent when progress feels slow.',
    note: 'Growth is often quiet before it becomes visible.',
  },
]

export function Philosophy() {
  return (
    <section id="approach" className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_60%_at_80%_20%,black,transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="04 — The mindset"
            title="The approach is simple. The habit is everything."
            tone="dark"
          />
          <Reveal>
            <p className="max-w-md text-pretty leading-relaxed text-ink-foreground/70">
              Discipline isn&apos;t a burst of motivation. It&apos;s the quiet decision to show up
              again tomorrow — especially on the days when progress feels slow.
            </p>
          </Reveal>
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6 border-l-2 border-accent pl-6"
          >
            <blockquote>
              <ScrollRevealText
                className="text-balance text-2xl font-medium leading-snug text-ink-foreground sm:text-3xl"
                segments={[
                  { text: '“Progress is not built in one day.' },
                  { text: 'It is built every day.”', className: 'text-accent' },
                ]}
              />
            </blockquote>
            <div className="flex gap-1.5" aria-hidden>
              {Array.from({ length: 7 }, (_, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0.2, opacity: 0.2 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.4 }}
                  className="h-8 w-full max-w-10 origin-bottom rounded-md bg-accent"
                />
              ))}
            </div>
          </motion.figure>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="flex flex-col"
        >
          {principles.map((p) => (
            <motion.li
              key={p.title}
              variants={fadeUp}
              className="group flex items-baseline gap-5 border-b border-ink-foreground/10 py-6 first:pt-0 lg:first:pt-6"
            >
              <span
                aria-hidden
                className="size-2.5 shrink-0 translate-y-[-2px] rounded-[3px] bg-accent transition-transform duration-300 group-hover:rotate-45"
              />
              <div className="flex flex-col gap-1.5 transition-transform duration-300 group-hover:translate-x-2">
                <span className="text-xl font-medium text-ink-foreground sm:text-2xl">
                  {p.title}
                </span>
                <span className="text-sm leading-relaxed text-ink-foreground/60 sm:text-base">
                  {p.note}
                </span>
              </div>
            </motion.li>
          ))}
          <motion.li variants={fadeUp} className="pt-6 font-mono text-sm text-ink-foreground/60">
            {'… and repeat.'}
          </motion.li>
        </motion.ul>
      </div>
    </section>
  )
}
