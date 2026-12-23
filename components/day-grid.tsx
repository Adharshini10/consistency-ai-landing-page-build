'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

const WEEKS = 12
const DAYS = 7

type DayGridProps = {
  activeWeeks?: [number, number]
  filledDays?: number
  className?: string
  cellClassName?: string
  label: string
}

function cellTone(dayIndex: number, active: boolean) {
  if (!active) return 'bg-primary/10'
  if (dayIndex === 5) return 'bg-accent'
  if (dayIndex === 6) return 'bg-ink'
  return 'bg-primary'
}

export function DayGrid({
  activeWeeks,
  filledDays = WEEKS * DAYS,
  className,
  cellClassName,
  label,
}: DayGridProps) {
  return (
    <div role="img" aria-label={label} className={cn('grid grid-cols-12 gap-1', className)}>
      {Array.from({ length: WEEKS }, (_, week) => (
        <div key={week} className="grid grid-rows-7 gap-1">
          {Array.from({ length: DAYS }, (_, day) => {
            const dayNumber = week * DAYS + day + 1
            const inRange = activeWeeks
              ? week + 1 >= activeWeeks[0] && week + 1 <= activeWeeks[1]
              : dayNumber <= filledDays
            return (
              <motion.span
                key={day}
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (dayNumber - 1) * 0.008, duration: 0.3 }}
                className={cn(
                  'aspect-square rounded-[3px] transition-colors duration-300',
                  cellTone(day, inRange),
                  cellClassName,
                )}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
