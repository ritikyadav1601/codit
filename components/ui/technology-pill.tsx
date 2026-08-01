import { cn } from '@/lib/utils'

export function TechnologyPill({ label, className }: { label: string; className?: string }) {
  return <span className={cn('inline-flex min-h-9 items-center rounded-full border border-black/8 bg-[#f6f5f8] px-4 py-2 text-xs font-semibold text-black/65 sm:text-sm', className)}>{label}</span>
}
