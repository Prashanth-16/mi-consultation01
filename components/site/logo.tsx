import { cn } from '@/lib/utils'

export function Logo({ className, tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <span className="font-serif text-3xl font-semibold leading-none tracking-tight text-brand">MI</span>
      <span
        aria-hidden="true"
        className={cn('h-7 w-px', tone === 'light' ? 'bg-ink-foreground/40' : 'bg-ink/30')}
      />
      <span
        className={cn(
          'font-serif text-sm font-medium uppercase tracking-[0.22em]',
          tone === 'light' ? 'text-ink-foreground' : 'text-ink',
        )}
      >
        MI Consultation
      </span>
    </span>
  )
}
