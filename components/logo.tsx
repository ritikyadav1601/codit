import { cn } from '@/lib/utils'

type LogoProps = {
  /** "light" for use on dark/navy backgrounds, "dark" for light backgrounds */
  variant?: 'light' | 'dark'
  withTagline?: boolean
  className?: string
}

export function Logo({
  variant = 'dark',
  withTagline = false,
  className,
}: LogoProps) {
  const codColor = variant === 'light' ? 'text-navy-foreground' : 'text-navy'

  return (
    <div className={cn('inline-flex flex-col leading-none', className)}>
      <span className="flex items-center font-heading text-2xl font-extrabold tracking-tight">
        <span className={codColor}>C</span>
        {/* code-bracket "o" */}
        <span
          className="mx-[1px] inline-flex size-6 items-center justify-center rounded-full text-brand"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 8-4 4 4 4" />
            <path d="m15 8 4 4-4 4" />
          </svg>
        </span>
        <span className={codColor}>d</span>
        <span className="ml-1 text-brand">it</span>
      </span>
      {withTagline && (
        <span
          className={cn(
            'mt-1 text-[10px] font-medium tracking-[0.18em] uppercase',
            variant === 'light' ? 'text-navy-foreground/70' : 'text-muted-foreground',
          )}
        >
          Start Your Digital Journey
        </span>
      )}
      <span className="sr-only">CodeIt — Start Your Digital Journey</span>
    </div>
  )
}
