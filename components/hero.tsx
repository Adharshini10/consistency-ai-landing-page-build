'use client'

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { HeroVisual } from '@/components/hero-visual'
import { Magnetic, Marquee, SplitWords } from '@/components/fx'
import { ease } from '@/components/reveal'

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

const topics = [
  'Variables & Data Types',
  'Loops',
  'Functions',
  'Lists & Dictionaries',
  'File Handling',
  'Exceptions',
  'OOP',
  'Modules',
  'Recursion',
  'Arrays',
  'Linked Lists',
  'Stacks & Queues',
  'Trees',
  'Graphs',
]

export function Hero() {
  const reduce = useReducedMotion()
  const mx = useSpring(useMotionValue(-400), { stiffness: 120, damping: 20 })
  const my = useSpring(useMotionValue(-400), { stiffness: 120, damping: 20 })
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, black, transparent 75%)`

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <section id="top" onPointerMove={onPointerMove} className="relative overflow-hidden">
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />
      <motion.div
        aria-hidden
        style={{ maskImage: spotlight, WebkitMaskImage: spotlight }}
        className="bg-grid-strong pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24 lg:pt-20">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="flex flex-col items-start gap-7"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-3 py-1.5 font-mono text-xs font-medium text-primary"
          >
            <span className="relative flex size-1.5" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            Python → Problem-solving → DSA
          </motion.p>

          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <SplitWords text="Consistency Builds Coders." delay={0.15} />{' '}
            <SplitWords
              text="Discipline Builds Careers."
              delay={0.45}
              wordClassName="text-sheen"
            />
          </h1>

          <motion.div variants={item} className="flex max-w-xl flex-col gap-3">
            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Learning to code can feel like a maze of tutorials with no clear way out. You
              don&apos;t need another random tutorial — you need a clear path, consistent practice,
              and the discipline to keep moving.
            </p>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground/80 sm:text-base">
              A structured 12-week journey from Python fundamentals into DSA, built one consistent
              day at a time.
            </p>
          </motion.div>

          <motion.div variants={item} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
              <motion.a
                href="#register"
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-shadow hover:shadow-xl hover:shadow-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-primary-foreground/25 blur-sm transition-transform duration-700 ease-out group-hover:translate-x-[450%]"
                />
                <span className="relative">Join the Course</span>
                <ArrowRight
                  className="relative size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </motion.a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <motion.a
                href="#curriculum"
                whileTap={{ scale: 0.96 }}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-base font-semibold text-foreground shadow-sm transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              >
                Explore Curriculum
                <ArrowDown
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden
                />
              </motion.a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="relative border-y border-border/60 bg-card/50 py-4 backdrop-blur"
      >
        <Marquee items={topics} />
      </motion.div>
    </section>
  )
}
