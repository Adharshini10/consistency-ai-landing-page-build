'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowDown, Binary, Check } from 'lucide-react'
import { DayGrid } from '@/components/day-grid'
import { Reveal, SectionHeading, ease } from '@/components/reveal'
import { cn } from '@/lib/utils'

const pythonWeeks: {
  weeks: [number, number]
  stage: string
  topic: string
  description: string
}[] = [
  {
    weeks: [1, 2],
    stage: 'Start with the fundamentals.',
    topic: 'Python Fundamentals and Syntax',
    description:
      'Learn how Python is written — variables, data types and the syntax everything else is built on.',
  },
  {
    weeks: [3, 4],
    stage: 'Learn to think logically.',
    topic: 'Conditional Statements, Loops and Functions',
    description:
      'Turn ideas into instructions a computer can follow, and break problems into reusable pieces.',
  },
  {
    weeks: [5, 6],
    stage: 'Work with data and collections.',
    topic: 'Strings, Lists, Tuples and Dictionaries',
    description:
      'Discover how real programs store, group and retrieve the information they work with.',
  },
  {
    weeks: [7, 8],
    stage: 'Handle more complex situations.',
    topic: 'Sets, File Handling and Exception Handling',
    description:
      'Work with data beyond memory and write programs that stay reliable when things go wrong.',
  },
  {
    weeks: [9, 10],
    stage: 'Understand structured programming.',
    topic: 'Object-Oriented Programming and Modules',
    description:
      'Learn to organise larger programs into clear, reusable parts using classes and modules.',
  },
  {
    weeks: [11, 12],
    stage: 'Combine knowledge through revision and practice.',
    topic: 'Advanced Concepts, Revision and Practice',
    description:
      'Bring every concept together with advanced topics, revision and daily coding practice.',
  },
]

function dayRange([start, end]: [number, number]) {
  return `Days ${(start - 1) * 7 + 1}–${end * 7}`
}

export function Roadmap() {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 70%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const current = pythonWeeks[active]

  return (
    <section id="curriculum" className="relative bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="02 — The journey"
          title="Two phases. One steady path."
          description="Clarity replaces confusion when the path is laid out week by week. Each two-week stage builds on the last — no guesswork, no jumping around."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal className="flex flex-col gap-6 rounded-3xl border border-border bg-background p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-primary px-3 py-1 font-mono text-xs font-semibold text-primary-foreground">
                  PHASE 01
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  12 Weeks | Days 1–84
                </span>
              </div>
              <h3 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Python
              </h3>

              <div className="flex flex-col gap-2">
                <div className="grid grid-cols-12 gap-1 font-mono text-[10px] text-muted-foreground">
                  {Array.from({ length: 12 }, (_, i) => (
                    <span
                      key={i}
                      className={cn(
                        'text-center transition-colors',
                        i + 1 >= current.weeks[0] &&
                          i + 1 <= current.weeks[1] &&
                          'font-semibold text-primary',
                      )}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
                <DayGrid
                  activeWeeks={current.weeks}
                  label={`Weeks ${current.weeks[0]} to ${current.weeks[1]} highlighted in the 12-week grid`}
                />
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-[3px] bg-primary" aria-hidden /> Mon–Fri
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-[3px] bg-accent" aria-hidden /> Saturday
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-[3px] bg-ink" aria-hidden /> Sunday
                  </span>
                </div>
              </div>

              <div className="min-h-44 rounded-2xl bg-card p-4" aria-live="polite">
                <p className="font-mono text-xs text-primary">
                  Weeks {current.weeks[0]}–{current.weeks[1]} · {dayRange(current.weeks)}
                </p>
                <p className="mt-1 text-lg font-semibold leading-snug text-foreground">
                  {current.topic}
                </p>
                <p className="mt-2 text-sm font-medium text-primary">{current.stage}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {current.description}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute bottom-3 left-[19px] top-3 w-0.5 rounded-full bg-border"
            />
            <motion.div
              aria-hidden
              style={{ scaleY: progress }}
              className="absolute bottom-3 left-[19px] top-3 w-0.5 origin-top rounded-full bg-gradient-to-b from-primary to-accent"
            />
            <ol ref={listRef} className="relative flex flex-col gap-3">
              {pythonWeeks.map((block, i) => {
                const isActive = i === active
                return (
                  <motion.li
                    key={block.topic}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, ease }}
                    className="flex gap-4"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'relative z-10 mt-5 flex size-10 shrink-0 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold transition-colors duration-300',
                        isActive
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-card text-muted-foreground',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={cn(
                        'flex min-w-0 flex-1 flex-col gap-1.5 rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                        isActive
                          ? 'border-primary/30 bg-background shadow-lg shadow-primary/10'
                          : 'border-border bg-card hover:border-primary/30',
                      )}
                    >
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                        <span className="font-semibold text-primary">
                          Weeks {block.weeks[0]}–{block.weeks[1]}
                        </span>
                        <span className="text-muted-foreground">{dayRange(block.weeks)}</span>
                      </span>
                      <span className="text-pretty text-lg font-semibold leading-snug text-foreground">
                        {block.topic}
                      </span>
                      <span className="text-pretty text-sm leading-relaxed text-muted-foreground">
                        {block.stage}
                      </span>
                    </button>
                  </motion.li>
                )
              })}
            </ol>
          </div>
        </div>

        <Reveal className="mt-16 flex flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 font-mono text-xs text-muted-foreground">
            <Check className="size-3.5 text-primary" aria-hidden />
            Python foundation complete
          </span>
          <motion.span
            aria-hidden
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-primary"
          >
            <ArrowDown className="size-5" />
          </motion.span>
        </Reveal>

        <Reveal className="relative mt-3 overflow-hidden rounded-3xl bg-ink p-6 text-ink-foreground sm:p-10">
          <div
            aria-hidden
            className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_left,black,transparent_70%)]"
          />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="flex max-w-2xl flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-accent-foreground">
                  PHASE 02
                </span>
                <span className="font-mono text-xs text-ink-foreground/70">Starting: Week 13</span>
              </div>
              <h3 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Data Structures &amp; Algorithms
              </h3>
              <p className="text-pretty text-lg font-medium leading-relaxed text-ink-foreground/90 sm:text-xl">
                You&apos;ve learned the language. You&apos;ve developed the habit. Now it&apos;s
                time to strengthen the way you think.
              </p>
              <p className="text-pretty text-sm leading-relaxed text-ink-foreground/70 sm:text-base">
                From Week 13, your Python foundation becomes the tool you use to explore data
                structures, algorithms and structured problem-solving practice.
              </p>
            </div>
            <div className="flex size-28 items-center justify-center rounded-3xl border border-ink-foreground/15 bg-ink-foreground/5 sm:size-32">
              <Binary className="size-12 text-accent" aria-hidden />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
