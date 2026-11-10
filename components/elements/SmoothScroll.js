'use client'
import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Lenis smooth scrolling for the page it is rendered on (same feel as the
 * Web Development page: 1.1s, ease-out cubic). Renders nothing.
 * Skips if another Lenis instance already runs, or the user prefers reduced motion.
 */
export default function SmoothScroll() {
    useEffect(() => {
        if (window.__lenis) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const lenis = new Lenis({ duration: 1.1, easing: (e) => 1 - Math.pow(1 - e, 3), autoRaf: true })
        window.__lenis = lenis
        return () => {
            if (window.__lenis === lenis) delete window.__lenis
            lenis.destroy()
        }
    }, [])
    return null
}
