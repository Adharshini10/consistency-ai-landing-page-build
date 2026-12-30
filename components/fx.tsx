'use client'

import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { cn } from '@/lib/utils'
import { ease, Reveal } from '@/components/reveal'

const spring = { stiffness: 220, damping: 18, mass: 0.4 }

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-primary to-accent"
    />
  )
}

export function Magnetic({
  children,
  className,
  strength = 0.3,
}: {
  children: React.ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      style={{ x, y }}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  )
}

export function useTilt(max = 10) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring)
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring)
  const glowX = useTransform(px, (v) => `${v * 100}%`)
  const glowY = useTransform(py, (v) => `${v * 100}%`)

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  function onPointerLeave() {
    px.set(0.5)
    py.set(0.5)
  }

  return { rotateX, rotateY, glowX, glowY, px, py, handlers: { onPointerMove, onPointerLeave } }
}

export function Spotlight({
  x,
  y,
  color = 'var(--primary)',
  size = 220,
  className,
}: {
  x: MotionValue<string>
  y: MotionValue<string>
  color?: string
  size?: number
  className?: string
}) {
  const background = useMotionTemplate`radial-gradient(${size}px circle at ${x} ${y}, color-mix(in oklab, ${color} 28%, transparent), transparent 70%)`
  return (
    <motion.div
      aria-hidden
      style={{ background }}
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100',
        className,
      )}
    />
  )
}

export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
}: {
  text: string
  className?: string
  wordClassName?: string
  delay?: number
}) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={cn('inline-block', wordClassName)}
            initial={{ y: '110%', rotate: 6, filter: 'blur(8px)', opacity: 0 }}
            animate={{ y: '0%', rotate: 0, filter: 'blur(0px)', opacity: 1 }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </span>
  )
}

function ScrollWord({
  word,
  progress,
  range,
  className,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  className?: string
}) {
  const opacity = useTransform(progress, range, [0.15, 1])
  const y = useTransform(progress, range, [6, 0])
  return (
    <motion.span style={{ opacity, y }} className={cn('inline-block', className)}>
      {word}
    </motion.span>
  )
}

export function ScrollRevealText({
  segments,
  className,
}: {
  segments: { text: string; className?: string }[]
  className?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 35%'] })
  const words = segments.flatMap((s) => s.text.split(' ').map((w) => ({ w, className: s.className })))
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{segments.map((s) => s.text).join(' ')}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={i}>
            <ScrollWord
              word={word.w}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
              className={word.className}
            />{' '}
          </span>
        ))}
      </span>
    </p>
  )
}

export function Bridge({
  label,
  segments,
  tone = 'light',
}: {
  label: string
  segments: { text: string; className?: string }[]
  tone?: 'light' | 'dark'
}) {
  return (
    <section
      aria-label={label}
      className={cn('relative', tone === 'dark' && 'bg-ink')}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 lg:py-20">
        <Reveal className="flex w-full items-center justify-center gap-4">
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease }}
            className="h-px w-16 origin-right bg-border sm:w-28"
          />
          <span
            className={cn(
              'flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em]',
              tone === 'light' ? 'text-primary' : 'text-accent',
            )}
          >
            <span className="size-1.5 rotate-45 rounded-[2px] bg-accent" aria-hidden />
            {label}
          </span>
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease }}
            className="h-px w-16 origin-left bg-border sm:w-28"
          />
        </Reveal>
        <ScrollRevealText
          segments={segments}
          className={cn(
            'text-balance text-2xl font-medium leading-snug sm:text-3xl lg:text-4xl',
            tone === 'light' ? 'text-foreground' : 'text-ink-foreground',
          )}
        />
      </div>
    </section>
  )
}

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const loop = [...items, ...items]
  return (
    <div
      className={cn(
        'relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]',
        className,
      )}
    >
      <ul aria-label="Topics covered" className="sr-only">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div aria-hidden className="animate-marquee flex w-max shrink-0 items-center gap-10 pr-10 hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-muted-foreground">
            {t}
            <span className="size-1.5 rotate-45 rounded-[2px] bg-primary" />
          </span>
        ))}
      </div>
    </div>
  )
}
