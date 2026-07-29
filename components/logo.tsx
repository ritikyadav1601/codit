import { cn } from '@/lib/utils'
import Image from 'next/image'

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
    <Image src="/images/logo.png" alt="Codit Logo" width={100} height={40} />
      {withTagline && (
        <span
          className={cn(
            'mt-1 text-[10px] font-medium uppercase tracking-[0.18em]',
            variant === 'light'
              ? 'text-navy-foreground/70'
              : 'text-muted-foreground',
          )}
        >
          Start Your Digital Journey
        </span>
      )}
      <span className="sr-only">Codit - Start Your Digital Journey</span>
    </div>
  )
}
