import { cn } from '@/lib/utils'

export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="grid size-8 grid-cols-3 gap-0.5 rounded-lg bg-ink p-1.5"
      >
        {[1, 1, 1, 1, 1, 0.4, 1, 0.4, 0.15].map((o, i) => (
          <span key={i} className="rounded-[2px] bg-accent" style={{ opacity: o }} />
        ))}
      </span>
      <span
        className={cn(
          'text-lg font-semibold tracking-tight',
          tone === 'light' ? 'text-foreground' : 'text-ink-foreground',
        )}
      >
        Consistency
        <span className={tone === 'light' ? 'text-primary' : 'text-accent'}>.AI</span>
      </span>
    </span>
  )
}
