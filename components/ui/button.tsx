import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { cva, type VariantProps } from 'class-variance-authority'

const buttonVariants = cva(
  'group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg border font-heading font-semibold transition-all outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-55',
  {
    variants: {
      variant: {
        default: 'border-brand bg-brand text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#c96d0d] hover:shadow-[var(--shadow-brand)]',
        primary: 'border-brand bg-brand text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#c96d0d] hover:shadow-[var(--shadow-brand)]',
        secondary: 'border-navy bg-navy text-white hover:-translate-y-0.5 hover:bg-navy/90',
        outline: 'border-brand bg-transparent text-brand hover:-translate-y-0.5 hover:bg-brand hover:text-white hover:shadow-[var(--shadow-brand)]',
        text: 'border-transparent bg-transparent px-0! text-brand hover:text-[#bd640b] [&_svg]:transition-transform [&:hover_svg]:translate-x-1',
        ghost: 'border-transparent bg-transparent text-navy hover:bg-black/5',
        destructive: 'border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20',
        link: 'border-transparent bg-transparent px-0 text-brand underline-offset-4 hover:underline',
      },
      size: {
        xs: 'h-7 gap-1 px-2 text-xs',
        sm: 'h-9 gap-1.5 px-4 text-sm',
        medium: 'h-11 gap-2 px-5 text-sm',
        default: 'h-11 gap-2 px-5 text-sm',
        lg: 'h-12 gap-2 px-7 text-base',
        icon: 'size-11 p-0',
        'icon-xs': 'size-7 p-0',
        'icon-sm': 'size-9 p-0',
        'icon-lg': 'size-12 p-0',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

type ButtonProps = VariantProps<typeof buttonVariants> & {
  children: ReactNode
  className?: string
  href?: string
  external?: boolean
  loading?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

function Button({ children, className, href, external, loading, leadingIcon, trailingIcon, variant, size, disabled, ...props }: ButtonProps) {
  const classes = buttonVariants({ variant, size, className })
  const content = <>{loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : leadingIcon}{children}{trailingIcon}</>

  if (href && external) return <a href={href} className={classes} target="_blank" rel="noreferrer">{content}</a>
  if (href) return <Link href={href} className={classes}>{content}</Link>
  return <button className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>{content}</button>
}

export { Button, buttonVariants }
