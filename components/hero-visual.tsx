'use client'

import { useEffect } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { Spotlight, useTilt } from '@/components/fx'
import { CalendarDays, Code2, GitBranch } from 'lucide-react'
import { DayGrid } from '@/components/day-grid'
import { ease } from '@/components/reveal'
import { cn } from '@/lib/utils'

const floatingCards = [
  {
    icon: CalendarDays,
    title: '12 Weeks',
    subtitle: 'of Python',
    position: 'md:absolute md:-left-6 md:-top-4 lg:-left-14',
    floatDelay: 0,
  },
  {
    icon: Code2,
    title: 'Daily',
    subtitle: 'Coding Practice',
    position: 'md:absolute md:-right-4 md:top-[30%] lg:-right-10',
    floatDelay: 1.2,
  },
  {
    icon: GitBranch,
    title: 'DSA',
    subtitle: 'from Week 13',
    position: 'md:absolute md:-bottom-4 md:-right-4 lg:-right-8',
    floatDelay: 2.4,
  },
]

const codeLines: { indent?: number; parts: [string, string][] }[] = [
  { parts: [['kw', 'def '], ['fn', 'practice'], ['tx', '(day):']] },
  { indent: 1, parts: [['tx', 'streak = '], ['nm', '0']] },
  { indent: 1, parts: [['kw', 'for '], ['tx', 'd '], ['kw', 'in '], ['fn', 'range'], ['tx', '('], ['nm', '1'], ['tx', ', day + '], ['nm', '1'], ['tx', '):']] },
  { indent: 2, parts: [['tx', 'streak += '], ['nm', '1']] },
  { indent: 1, parts: [['kw', 'return '], ['st', 'f"Day {streak}: keep going"']] },
  { parts: [] },
  { parts: [['fn', 'print'], ['tx', '(practice('], ['nm', '84'], ['tx', '))']] },
]

const tokenClass: Record<string, string> = {
  kw: 'text-accent',
  fn: 'text-ink-foreground font-semibold',
  tx: 'text-ink-foreground/80',
  nm: 'text-accent',
  st: 'text-ink-foreground/60 italic',
}

const terminalText = 'Day 84: keep going'

function TypedOutput() {
  const count = useMotionValue(0)
  const text = useTransform(count, (v) => terminalText.slice(0, Math.round(v)))
  useEffect(() => {
    const controls = animate(count, terminalText.length, {
      duration: 1.2,
      delay: 1.5,
      ease: 'linear',
    })
    return () => controls.stop()
  }, [count])
  return (
    <>
      <span className="sr-only">{terminalText}</span>
      <motion.span aria-hidden className="text-ink-foreground/80">
        {text}
      </motion.span>
    </>
  )
}

function ParallaxCard({
  px,
  py,
  depth,
  children,
}: {
  px: MotionValue<number>
  py: MotionValue<number>
  depth: number
  children: React.ReactNode
}) {
  const x = useSpring(useTransform(px, [0, 1], [-depth, depth]), { stiffness: 150, damping: 20 })
  const y = useSpring(useTransform(py, [0, 1], [-depth, depth]), { stiffness: 150, damping: 20 })
  return <motion.div style={{ x, y }}>{children}</motion.div>
}

export function HeroVisual() {
  const { rotateX, rotateY, glowX, glowY, px, py, handlers } = useTilt(7)
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.3, ease }}
      {...handlers}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="group relative mx-auto flex w-full max-w-lg flex-col gap-4 md:py-6"
    >
      <div className="relative overflow-hidden rounded-2xl bg-ink shadow-2xl shadow-primary/25 ring-1 ring-ink">
        <Spotlight x={glowX} y={glowY} color="var(--accent)" size={300} />
        <div className="flex items-center justify-between border-b border-ink-foreground/10 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-ink-foreground/20" />
            <span className="size-2.5 rounded-full bg-ink-foreground/20" />
            <span className="size-2.5 rounded-full bg-accent" />
          </div>
          <span className="font-mono text-xs text-ink-foreground/60">day_84.py</span>
        </div>
        <pre className="overflow-x-auto px-4 py-5 font-mono text-[13px] leading-6 sm:text-sm">
          <code>
            {codeLines.map((line, i) => (
              <motion.span
                key={i}
                className="block"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.08, duration: 0.4 }}
              >
                <span className="mr-4 inline-block w-4 select-none text-right text-ink-foreground/30">
                  {i + 1}
                </span>
                {'    '.repeat(line.indent ?? 0)}
                {line.parts.map(([type, text], j) => (
                  <span key={j} className={tokenClass[type]}>
                    {text}
                  </span>
                ))}
              </motion.span>
            ))}
          </code>
        </pre>
        <div className="flex items-center gap-2 border-t border-ink-foreground/10 px-4 py-3 font-mono text-xs">
          <span className="text-accent">{'>>>'}</span>
          <TypedOutput />
          <motion.span
            aria-hidden
            className="h-4 w-1.5 bg-accent"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.1, repeat: Infinity }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card/90 p-4 shadow-xl shadow-primary/10 backdrop-blur md:mr-16">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-foreground">Phase 01 · 84 days</p>
          <p className="font-mono text-xs text-muted-foreground">12 weeks × 7 days</p>
        </div>
        <DayGrid label="A grid of 84 days representing the 12-week Python phase" filledDays={84} />
      </div>

      <ul className="flex flex-wrap gap-2 md:contents">
        {floatingCards.map((card, i) => (
          <motion.li
            key={card.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.15, duration: 0.5, ease }}
            className={cn('z-10', card.position)}
          >
            <ParallaxCard px={px} py={py} depth={18 + i * 8}>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: card.floatDelay }}
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 shadow-lg shadow-primary/15"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <card.icon className="size-4" aria-hidden />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-foreground">{card.title}</span>
                  <span className="text-xs text-muted-foreground">{card.subtitle}</span>
                </span>
              </motion.div>
            </ParallaxCard>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}
