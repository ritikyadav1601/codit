import Image from 'next/image'
import { cn } from '@/lib/utils'

type LogoProps = { className?: string; variant?: 'light' | 'dark'; withTagline?: boolean }

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn('relative inline-flex h-10.5 w-22.75 items-center font-heading text-[30px] font-bold leading-none text-[#0b1120] sm:h-12.5 sm:w-26 sm:text-[34px] lg:h-15 lg:w-29 lg:text-[41.445px]', className)}>
      <span>Cod</span>
      <Image src="/figma/logo-code.svg" alt="" width={14} height={14} className="absolute left-7.5 top-4.5 size-2.75 sm:left-8.5 sm:top-5.25 sm:size-3 lg:left-10 lg:top-6 lg:size-3.5" />
      <span className="ml-1 text-[#df7a0f]">it</span>
      <span className="sr-only">Codit</span>
    </span>
  )
}
