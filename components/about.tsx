'use client'

import { motion } from 'motion/react'
import { Route, Repeat, BriefcaseBusiness } from 'lucide-react'
import { SectionHeading, fadeUp, stagger } from '@/components/reveal'

const features = [
  {
    icon: Route,
    title: 'Structured Learning',
    description: 'Follow a clear learning path.',
  },
  {
    icon: Repeat,
    title: 'Daily Coding Practice',
    description: 'Strengthen logic through consistent practice.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Interview Preparation',
    description: 'Improve problem-solving and technical confidence.',
  },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        <SectionHeading
          eyebrow="About"
          title="Small Steps. Strong Foundations. Consistent Growth."
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Consistency.AI is built around structured learning, regular coding practice and
          continuous improvement. Build your programming foundation step by step and develop the
          confidence to solve problems.
        </motion.p>
      </div>

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="mt-14 grid gap-4 md:grid-cols-3"
      >
        {features.map((feature) => (
          <motion.li
            key={feature.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-primary/10"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
              <feature.icon className="size-5" aria-hidden />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100"
            />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
