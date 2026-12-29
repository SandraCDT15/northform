import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

const variants = {
    primary:
        'bg-text-primary text-background-primary hover:border-text-secondary hover:bg-text-secondary',
    secondary:
        'bg-transparent text-text-primary hover:bg-text-primary hover:text-background-primary',
}

type ButtonProps = {
    variant?: 'primary' | 'secondary'
} & (
    | (ComponentPropsWithoutRef<'button'> & { href?: never })
    | (ComponentPropsWithoutRef<typeof Link> & {
          disabled?: never
      })
)

export function Button({ variant = 'primary', ...props }: ButtonProps) {
    const className = [
        'inline-flex min-h-12 items-center justify-center gap-2 border border-text-primary px-6 py-3 font-sans text-navigation text-center no-underline transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        props.className,
    ]
        .filter(Boolean)
        .join(' ')

    if ('href' in props && props.href !== undefined) {
        return <Link {...props} className={className} />
    }

    const { type = 'button', ...buttonProps } = props
    return <button {...buttonProps} type={type} className={className} />
}
