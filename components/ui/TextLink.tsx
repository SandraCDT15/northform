import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

const variants = {
    inline: '',
    navigation: 'inline-flex min-h-12 items-center text-navigation',
}

type TextLinkProps = ComponentPropsWithoutRef<typeof Link> & {
    variant?: 'inline' | 'navigation'
}

export function TextLink({
    variant = 'inline',
    className,
    ...props
}: TextLinkProps) {
    return (
        <Link
            {...props}
            className={[
                'text-text-primary underline underline-offset-4 transition-colors duration-200 hover:text-text-secondary',
                variants[variant],
                className,
            ]
                .filter(Boolean)
                .join(' ')}
        />
    )
}
