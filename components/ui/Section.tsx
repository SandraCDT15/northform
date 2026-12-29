import type { ComponentPropsWithoutRef } from 'react'
import { Container } from './Container'

const backgrounds = {
    primary: 'bg-background-primary',
    secondary: 'bg-background-secondary',
}

type SectionProps = ComponentPropsWithoutRef<'section'> & {
    background?: 'primary' | 'secondary'
    container?: false | 'wide' | 'content' | 'prose'
}

export function Section({
    background = 'primary',
    container = 'content',
    className,
    children,
    ...props
}: SectionProps) {
    return (
        <section
            className={[
                'py-(--layout-section-spacing)',
                backgrounds[background],
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            {...props}
        >
            {container === false ? (
                children
            ) : (
                <Container width={container}>{children}</Container>
            )}
        </section>
    )
}
