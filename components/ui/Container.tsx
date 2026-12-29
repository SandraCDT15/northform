import type { ComponentPropsWithoutRef } from 'react'

const widths = {
    wide: 'max-w-(--layout-container-wide)',
    content: 'max-w-(--layout-container-content)',
    prose: 'max-w-(--layout-container-prose)',
}

type ContainerProps = ComponentPropsWithoutRef<'div'> & {
    width?: 'wide' | 'content' | 'prose'
}

export function Container({
    width = 'content',
    className,
    children,
    ...props
}: ContainerProps) {
    return (
        <div
            className={[
                'box-border mx-auto w-full px-(--layout-page-gutter)',
                widths[width],
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            {...props}
        >
            {children}
        </div>
    )
}
