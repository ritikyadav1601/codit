import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function IconBox({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand ring-1 ring-brand/15', className)}>{children}</span>
}
