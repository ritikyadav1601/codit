import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

export function SectionBadge({ className, children, ...props }: ComponentPropsWithoutRef<'span'>) {
  return <span className={cn('relative isolate inline-flex overflow-hidden rounded-full bg-[#fbf1e5] px-7 py-2 font-heading text-sm font-semibold uppercase leading-none tracking-[.2em] text-black/70', className)} {...props}><span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full border-2 border-brand mask-[linear-gradient(90deg,#000_0%,rgba(0,0,0,.8)_18%,transparent_48%)]" />{children}</span>
}
