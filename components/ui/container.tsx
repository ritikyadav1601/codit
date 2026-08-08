import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

export function Container({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('mx-auto w-full max-w-285 px-5 sm:px-8 xl:px-0', className)} {...props} />
}
