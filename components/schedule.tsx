'use client'

import { motion } from 'motion/react'
import { Code2, MessagesSquare, Brain } from 'lucide-react'
import { Reveal, SectionHeading, fadeUp, stagger } from '@/components/reveal'
import { Spotlight, useTilt } from '@/components/fx'
import { cn } from '@/lib/utils'

type Day = {
  short: string
  name: string
  activity: string
  kind: 'learn' | 'interview' | 'aptitude'
}

const days: Day[] = [
  { short: 'Mon', name: 'Monday', activity: 'Learning and Coding Practice', kind: 'learn' },
  { short: 'Tue', name: 'Tuesday', activity: 'Learning and Coding Practice', kind: 'learn' },
  { short: 'Wed', name: 'Wednesday', activity: 'Learning and Coding Practice', kind: 'learn' },
  { short: 'Thu', name: 'Thursday', activity: 'Learning and Coding Practice', kind: 'learn' },
  { short: 'Fri', name: 'Friday', activity: 'Learning and Coding Practice', kind: 'learn' },
  { short: 'Sat', name: 'Saturday', activity: 'Interview Preparation Day', kind: 'interview' },
  { short: 'Sun', name: 'Sunday', activity: 'Aptitude Practice', kind: 'aptitude' },
]

const styles = {
  learn: {
    card: 'bg-card border-border text-foreground',
    icon: 'bg-primary/10 text-primary',
    sub: 'text-muted-foreground',
    Icon: Code2,
  },
  interview: {
    card: 'bg-primary border-primary text-primary-foreground shadow-xl shadow-primary/30',
    icon: 'bg-primary-foreground/15 text-primary-foreground',
    sub: 'text-primary-foreground/80',
    Icon: MessagesSquare,
  },
  aptitude: {
    card: 'bg-ink border-ink text-ink-foreground shadow-xl shadow-ink/20',
    icon: 'bg-accent/15 text-accent',
    sub: 'text-ink-foreground/70',
    Icon: Brain,
  },
}

export function Schedule() {
  return (
    <section id="schedule" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        eyebrow="03 — The habit"
        title="Consistency becomes a habit."
        description="Progress doesn't happen in one long study session. It grows through small efforts repeated every day — which is why your week is built around a routine you can keep."
      />

      <motion.ol
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7"
      >
        {days.map((day) => (
          <DayCard key={day.name} day={day} />
        ))}
      </motion.ol>

      <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Five days to learn and build. One day to prepare for interviews. One day to sharpen
          aptitude. Then the week begins again — and that repetition is where progress comes from.
        </p>
      </Reveal>
    </section>
  )
}

function DayCard({ day }: { day: Day }) {
  const s = styles[day.kind]
  const { rotateX, rotateY, glowX, glowY, handlers } = useTilt(12)
  return (
    <motion.li
      variants={fadeUp}
      whileHover={{ y: -8, scale: 1.02 }}
      {...handlers}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={cn(
        'group relative flex flex-row items-center gap-4 overflow-hidden rounded-2xl border p-4 transition-shadow hover:shadow-2xl hover:shadow-primary/20 sm:flex-col sm:items-start sm:justify-between sm:gap-8 sm:p-5 lg:min-h-56',
        s.card,
        day.kind !== 'learn' && 'md:col-span-2 lg:col-span-1',
      )}
    >
      <Spotlight
        x={glowX}
        y={glowY}
        color={day.kind === 'learn' ? 'var(--primary)' : 'var(--accent)'}
        size={180}
      />
              <div className="relative flex items-center gap-3 sm:w-full sm:justify-between">
                <span className="font-mono text-sm font-semibold uppercase tracking-wider">
                  {day.short}
                </span>
                <span className={cn('flex size-9 items-center justify-center rounded-lg', s.icon)}>
                  <s.Icon className="size-4" aria-hidden />
                </span>
              </div>
      <div className="relative flex flex-col gap-1">
        <h3 className="font-semibold leading-snug">{day.name}</h3>
        <p className={cn('text-sm leading-relaxed', s.sub)}>{day.activity}</p>
      </div>
    </motion.li>
  )
}
