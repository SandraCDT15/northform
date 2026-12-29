'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { TextLink } from '@/components/ui/TextLink'

const navigation = [
    { label: 'Work', id: 'work' },
    { label: 'Studio', id: 'studio' },
    { label: 'Services', id: 'services' },
    { label: 'Contact', id: 'contact' },
]

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuButtonRef = useRef<HTMLButtonElement>(null)
    const menuRef = useRef<HTMLDivElement>(null)
    const wordmarkRef = useRef<HTMLAnchorElement>(null)

    useEffect(() => {
        if (!menuOpen) return

        const desktop = window.matchMedia('(min-width: 48rem)')
        let mobileHasFocus =
            menuRef.current?.contains(document.activeElement) ||
            document.activeElement === menuButtonRef.current
        const trackFocus = () => {
            mobileHasFocus =
                menuRef.current?.contains(document.activeElement) ||
                document.activeElement === menuButtonRef.current
        }
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false)
                menuButtonRef.current?.focus()
            }
        }
        const handleBreakpoint = (event: MediaQueryListEvent) => {
            if (event.matches) {
                if (mobileHasFocus) {
                    wordmarkRef.current?.focus()
                }
                setMenuOpen(false)
            }
        }

        document.addEventListener('keydown', handleEscape)
        document.addEventListener('focusin', trackFocus)
        desktop.addEventListener('change', handleBreakpoint)
        return () => {
            document.removeEventListener('keydown', handleEscape)
            document.removeEventListener('focusin', trackFocus)
            desktop.removeEventListener('change', handleBreakpoint)
        }
    }, [menuOpen])

    function selectDestination(
        event: MouseEvent<HTMLAnchorElement>,
        id: string
    ) {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return
        }

        event.preventDefault()
        setMenuOpen(false)
        requestAnimationFrame(() => {
            const target = document.getElementById(id)
            if (window.location.hash !== `#${id}`) {
                window.location.hash = id
            }
            if (!target) {
                menuButtonRef.current?.focus()
                return
            }

            if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
                target.setAttribute('tabindex', '-1')
                target.addEventListener(
                    'blur',
                    () => target.removeAttribute('tabindex'),
                    { once: true }
                )
            }
            target.scrollIntoView()
            target.focus({ preventScroll: true })
        })
    }

    return (
        <header className="sticky top-0 z-50 bg-background-primary text-text-primary">
            <nav aria-label="Primary navigation">
                <Container
                    width="wide"
                    className="flex h-20 items-center justify-between gap-6"
                >
                    <Link
                        ref={wordmarkRef}
                        href="/"
                        aria-label="NORTHFORM home"
                        className="inline-flex min-h-12 items-center font-semibold tracking-(--letter-spacing-label)"
                        onClick={() => setMenuOpen(false)}
                    >
                        NORTHFORM
                    </Link>

                    <div className="hidden items-center gap-8 md:flex">
                        <ul className="flex items-center gap-6">
                            {navigation.map(({ label, id }) => (
                                <li key={id}>
                                    <TextLink
                                        href={`#${id}`}
                                        variant="navigation"
                                    >
                                        {label}
                                    </TextLink>
                                </li>
                            ))}
                        </ul>
                        <Button href="#contact">Start a Project</Button>
                    </div>

                    <button
                        ref={menuButtonRef}
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="inline-flex min-h-12 min-w-12 items-center justify-center gap-2 text-navigation md:hidden"
                    >
                        {menuOpen ? 'Close' : 'Menu'}
                        <span
                            aria-hidden="true"
                            className="flex w-5 flex-col gap-1"
                        >
                            <span className="h-px w-full bg-text-primary" />
                            <span className="h-px w-full bg-text-primary" />
                        </span>
                    </button>
                </Container>

                <div
                    ref={menuRef}
                    id="mobile-navigation"
                    hidden={!menuOpen}
                    className="max-h-[calc(100dvh-var(--space-20))] overflow-y-auto md:hidden"
                >
                    <Container width="wide" className="pb-6">
                        <ul className="flex flex-col">
                            {navigation.map(({ label, id }) => (
                                <li key={id}>
                                    <TextLink
                                        href={`#${id}`}
                                        variant="navigation"
                                        onClick={(event) =>
                                            selectDestination(event, id)
                                        }
                                    >
                                        {label}
                                    </TextLink>
                                </li>
                            ))}
                        </ul>
                        <Button
                            href="#contact"
                            className="mt-4"
                            onClick={(event) =>
                                selectDestination(event, 'contact')
                            }
                        >
                            Start a Project
                        </Button>
                    </Container>
                </div>
            </nav>
        </header>
    )
}
