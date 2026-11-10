'use client'
import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

const KEY = 'aktivacity-theme'
const listeners = new Set()
const read = () => (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
const subscribe = (cb) => { listeners.add(cb); return () => listeners.delete(cb) }

function apply(next) {
    document.documentElement.dataset.theme = next
    try { localStorage.setItem(KEY, next) } catch (e) { }
    listeners.forEach((l) => l())
}

/**
 * Light / dark switch. Uses the View Transitions API for a circular reveal that
 * grows from the button (850ms); falls back to a 0.5s colour cross-fade.
 */
export default function ThemeToggle({ className = '' }) {
    const theme = useSyncExternalStore(subscribe, read, () => 'dark')
    const next = theme === 'dark' ? 'light' : 'dark'

    const onClick = (e) => {
        const root = document.documentElement
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduce) return apply(next)
        if (!document.startViewTransition) {
            root.classList.add('theme-fade')
            apply(next)
            window.setTimeout(() => root.classList.remove('theme-fade'), 520)
            return
        }
        const r = e.currentTarget.getBoundingClientRect()
        const x = r.left + r.width / 2
        const y = r.top + r.height / 2
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
        document.startViewTransition(() => { flushSync(() => apply(next)) }).ready.then(() => {
            root.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 850, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
            )
        })
    }

    return (
        <button type="button" onClick={onClick} aria-label={`Switch to ${next} theme`} className={`theme-toggle ${className}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-toggle-icon theme-toggle-sun">
                <circle cx="12" cy="12" r="4.5" fill="#e9fe49" />
                <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    {Array.from({ length: 8 }, (_, i) => {
                        const a = (i * Math.PI) / 4
                        return <line key={i} x1={(12 + 8 * Math.cos(a)).toFixed(2)} y1={(12 + 8 * Math.sin(a)).toFixed(2)} x2={(12 + 10.5 * Math.cos(a)).toFixed(2)} y2={(12 + 10.5 * Math.sin(a)).toFixed(2)} />
                    })}
                </g>
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-toggle-icon theme-toggle-moon">
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" />
            </svg>
        </button>
    )
}
