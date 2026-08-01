import { cn } from '@/lib/utils'

type Props = { eyebrow: string; title: string; description?: string; align?: 'left' | 'center'; className?: string }

export function SectionHeader({ eyebrow, title, description, align = 'center', className }: Props) {
  return (
    <div className={cn('flex flex-col gap-4', align === 'center' ? 'mx-auto max-w-180 items-center text-center' : 'max-w-155 items-start', className)}>
      <p className="inline-flex rounded-full border border-brand bg-brand/10 px-7 py-2 text-xs font-bold uppercase leading-4 tracking-[0.18em] text-black/70">{eyebrow}</p>
      <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.18] tracking-tight text-navy">{title}</h2>
      {description && <p className="max-w-160 text-sm leading-6 text-black/65 sm:text-base">{description}</p>}
    </div>
  )
}
