import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode }

export function IconButton({ label, children, className, type = 'button', ...props }: IconButtonProps) {
  return <button type={type} aria-label={label} className={cn('inline-flex size-11 items-center justify-center rounded-full text-navy transition-colors outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2', className)} {...props}>{children}</button>
}
