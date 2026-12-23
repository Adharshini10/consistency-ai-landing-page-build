'use client'

import { motion, type Variants } from 'motion/react'
import { cn } from '@/lib/utils'

export const ease = [0.22, 1, 0.36, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
}) {
  return (
    <Reveal
      className={cn(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
      )}
    >
      <p
        className={cn(
          'font-mono text-xs font-medium uppercase tracking-[0.2em]',
          tone === 'light' ? 'text-primary' : 'text-accent',
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl',
          tone === 'light' ? 'text-foreground' : 'text-ink-foreground',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'text-pretty text-base leading-relaxed sm:text-lg',
            tone === 'light' ? 'text-muted-foreground' : 'text-ink-foreground/70',
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
