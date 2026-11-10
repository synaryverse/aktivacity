'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Smooth scrolling (Lenis) + scroll animations (GSAP) for the Services page only.
 * Renders nothing; it just wires behaviour onto the existing markup.
 */
export default function ServicesMotion() {
    useEffect(() => {
        if (typeof window === 'undefined') return
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduce) return

        gsap.registerPlugin(ScrollTrigger)

        // ---- Lenis smooth scroll, driven by the GSAP ticker ----
        const lenis = new Lenis({
            duration: 1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        })
        window.__lenis = lenis
        lenis.on('scroll', ScrollTrigger.update)
        const tick = (time) => lenis.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)

        const root = document.querySelector('.massive-service-container')
        const ctx = gsap.context(() => {
            if (!root) return
            const q = (sel) => gsap.utils.toArray(sel, root)
            const trigger = (el, start = 'top 96%') => ({ trigger: el, start, toggleActions: 'play none none none', once: true })

            // Section heads: tag -> heading -> paragraph
            q('.section-title, .svc-list-head').forEach((head) => {
                const parts = head.querySelectorAll(':scope > *')
                gsap.from(parts, {
                    y: 30, opacity: 0, duration: 0.6, clearProps: 'transform,opacity,clipPath', ease: 'power3.out', stagger: 0.08,
                    scrollTrigger: trigger(head),
                })
            })

            // Service rows
            q('.svc-row').forEach((row) => {
                const tl = gsap.timeline({ scrollTrigger: trigger(row, 'top 96%') })
                tl.from(row, { y: 40, opacity: 0, duration: 0.6, clearProps: 'transform,opacity,clipPath', ease: 'power3.out' })
                  .from(row.querySelector('.svc-num'), { x: -20, opacity: 0, duration: 0.45, clearProps: 'transform,opacity,clipPath', ease: 'power2.out' }, 0.1)
                  .from(row.querySelectorAll('.svc-body > *'), { y: 20, opacity: 0, duration: 0.5, stagger: 0.06, clearProps: 'transform,opacity,clipPath', ease: 'power2.out' }, 0.15)
                  .from(row.querySelector('.svc-thumb'), { clipPath: 'inset(0% 0% 0% 100% round 20px)', duration: 0.8, clearProps: 'transform,opacity,clipPath', ease: 'power3.out' }, 0)
            })

            // Stat cards
            ScrollTrigger.batch(q('.stat-cell'), {
                start: 'top 96%', once: true,
                onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, scale: 0.97, duration: 0.6, stagger: 0.08, clearProps: 'transform,opacity,clipPath', ease: 'power3.out' }),
            })

            // Industries: copy + slider
            const indCopy = q('.industry-deep .col-lg-5 > *')
            if (indCopy.length) gsap.from(indCopy, { y: 30, opacity: 0, duration: 0.6, stagger: 0.08, clearProps: 'transform,opacity,clipPath', ease: 'power3.out', scrollTrigger: trigger('.industry-deep', 'top 90%') })
            const indSlider = q('.industry-deep .col-lg-7')
            if (indSlider.length) gsap.from(indSlider, { x: 40, opacity: 0, duration: 0.7, clearProps: 'transform,opacity,clipPath', ease: 'power3.out', scrollTrigger: trigger('.industry-deep', 'top 90%') })

            // How we work steps
            ScrollTrigger.batch(q('.path-node'), {
                start: 'top 96%', once: true,
                onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: 0.6, stagger: 0.08, clearProps: 'transform,opacity,clipPath', ease: 'power3.out' }),
            })

            // Case study slider
            q('.case-study-vsesion01 .spotlight-card').forEach((el) =>
                gsap.from(el, { y: 50, opacity: 0, scale: 0.98, duration: 0.8, clearProps: 'transform,opacity,clipPath', ease: 'power3.out', scrollTrigger: trigger(el, 'top 94%') })
            )

            // FAQ items
            ScrollTrigger.batch(q('.faq-item'), {
                start: 'top 98%', once: true,
                onEnter: (els) => gsap.from(els, { y: 24, opacity: 0, duration: 0.5, stagger: 0.06, clearProps: 'transform,opacity,clipPath', ease: 'power2.out' }),
            })
        }, root || undefined)

        const refresh = () => ScrollTrigger.refresh()
        window.addEventListener('load', refresh)
        const t = setTimeout(refresh, 800)

        return () => {
            clearTimeout(t)
            window.removeEventListener('load', refresh)
            ctx.revert()
            gsap.ticker.remove(tick)
            if (window.__lenis === lenis) delete window.__lenis
            lenis.destroy()
        }
    }, [])

    return null
}
