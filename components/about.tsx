'use client'

import { motion } from 'motion/react'
import { Compass, Code2, Flame } from 'lucide-react'
import { Reveal, SectionHeading, fadeUp, stagger } from '@/components/reveal'

const problems = [
  {
    icon: Compass,
    stage: '01',
    title: 'Too much information, not enough direction.',
    description:
      'Another tutorial, another roadmap, another opinion. The options multiply, but the way forward stays unclear.',
  },
  {
    icon: Code2,
    stage: '02',
    title: 'Learning concepts without applying them.',
    description:
      'Watching someone else code feels like progress. Without writing code yourself, the ideas never become yours.',
  },
  {
    icon: Flame,
    stage: '03',
    title: 'Starting strong, then drifting.',
    description:
      'Motivation gets you through the first week. Without a routine that expects you to show up, the habit fades.',
  },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        <SectionHeading
          eyebrow="01 — The problem"
          title="Learning to code is hard enough. Finding the way shouldn't be."
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Most beginners don&apos;t lack effort. They lack direction. Endless tutorials,
          disconnected concepts and no steady routine turn a clear goal into constant
          second-guessing.
        </motion.p>
      </div>

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="mt-14 grid gap-4 md:grid-cols-3"
      >
        {problems.map((problem) => (
          <motion.li
            key={problem.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-primary/10"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <problem.icon className="size-5" aria-hidden />
              </span>
              <span className="font-mono text-xs font-semibold text-muted-foreground">
                {problem.stage}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-balance text-xl font-semibold tracking-tight text-foreground">
                {problem.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{problem.description}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>

      <Reveal className="mt-4 overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground shadow-xl shadow-primary/25 sm:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <p className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/75">
            The way forward
          </p>
          <p className="text-pretty text-lg font-medium leading-relaxed sm:text-xl">
            Consistency.AI brings structure to the learning process, helping beginners build a
            foundation through guided learning and regular practice.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
