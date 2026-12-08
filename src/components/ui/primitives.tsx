import { Slot } from '@radix-ui/react-slot'
import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '@/lib/utils'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'outline'
  size?: 'sm' | 'md'
  asChild?: boolean
}

export function Button({ className, variant = 'primary', size = 'md', asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-accent',
        size === 'sm' ? 'h-8 px-3 text-xs' : 'h-9 px-4 text-sm',
        variant === 'primary' && 'bg-accent text-white hover:bg-accent-hover',
        variant === 'outline' && 'border border-line text-fg hover:bg-bg-2',
        variant === 'ghost' && 'text-muted hover:text-fg hover:bg-bg-2',
        className,
      )}
      {...props}
    />
  )
}

export function Input({ className, ref, ...props }: InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }) {
  return (
    <input
      ref={ref}
      className={cn(
        'h-9 w-full rounded-md border border-line bg-bg-2 px-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none',
        className,
      )}
      {...props}
    />
  )
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-lg border border-line bg-card', className)} {...props} />
}

export function CardHeader({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">{title}</h2>
      {right}
    </div>
  )
}

const KIND = {
  demo: { label: 'DEMO DATA', cls: 'border-warn/40 bg-warn/10 text-warn' },
  live: { label: 'LIVE', cls: 'border-up/40 bg-up/10 text-up' },
  delayed: { label: 'DELAYED', cls: 'border-accent/40 bg-accent/10 text-accent' },
  historical: { label: 'HISTORICAL', cls: 'border-line bg-bg-2 text-muted' },
} as const

/** Every data surface must declare whether its data is live, delayed, historical or demo. */
export function DataBadge({ kind, source, asOf }: { kind: keyof typeof KIND; source?: string; asOf?: string }) {
  const k = KIND[kind]
  return (
    <span
      title={[source && `Source: ${source}`, asOf && `As of ${asOf}`].filter(Boolean).join(' · ') || undefined}
      className={cn('rounded border px-1.5 py-0.5 text-[10px] font-semibold tracking-wide', k.cls)}
    >
      {k.label}
    </span>
  )
}
