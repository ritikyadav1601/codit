import Image from 'next/image'
import { cn } from '@/lib/utils'

type LogoProps = { className?: string; variant?: 'light' | 'dark'; withTagline?: boolean }

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn('inline-flex h-10', className)}>
      <Image src="/images/logo.svg" alt="Codit" width={122} height={62} className="h-full w-auto object-contain" />
    </span>
  )
}
