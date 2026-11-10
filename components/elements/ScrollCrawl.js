'use client'
import { memo, useEffect, useRef } from 'react'

/*
 * Pinned statement whose words sharpen from blurred/dim to solid as you scroll
 * (same effect as the "01 — Our approach" section on the Web Development page).
 *
 *  label    small eyebrow above the text
 *  text     the statement; wrap accent words in **double asterisks** (lime / ink)
 *  as       tag for the statement ('h1' for a page hero, 'p' otherwise)
 *  reveal   how many words are already sharp before scrolling (good for a hero)
 *  height   pinned scroll length, e.g. '260vh'
 */
function ScrollCrawl({ label, text, as: Tag = 'p', reveal = 0, height = '260vh', className = '' }) {
    const rootRef = useRef(null)

    // split into words; ** marks accent words
    const words = []
    text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).forEach((part, pi) => {
        const accent = part.startsWith('**')
        part.replace(/\*\*/g, '').split(/(\s+)/).forEach((w, wi) => {
            if (!w) return
            if (/^\s+$/.test(w)) words.push(' ')
            else words.push(<span key={`${pi}-${wi}`} className="scx-w" data-a={accent ? '1' : undefined}>{w}</span>)
        })
    })

    useEffect(() => {
        const root = rootRef.current
        if (!root) return
        const ws = Array.from(root.querySelectorAll('.scx-w'))
        const fill = root.querySelector('.scx-bar span')
        const clamp = (v) => Math.max(0, Math.min(1, v))
        const palette = () => document.documentElement.dataset.theme === 'light'
            ? { dim: [196, 191, 180], ink: [17, 15, 12], acc: [17, 15, 12] }
            : { dim: [78, 78, 74], ink: [255, 255, 255], acc: [233, 254, 73] }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            root.classList.add('is-static')
            return
        }

        let frame = 0
        const update = () => {
            frame = 0
            const pal = palette()
            const r = root.getBoundingClientRect()
            const vh = window.innerHeight
            const span = r.height - vh
            // pinned progress (drives the bar)
            const t = span <= 0 ? 1 : clamp(-r.top / span)
            // words start sharpening while the section scrolls into view (from 60% down the
            // screen), so the first words are readable when it pins; done before the pin releases
            const lead = vh * 0.6
            const u0 = span <= 0 ? 1 : clamp((lead - r.top) / (span * 0.8 + lead))
            const head = reveal + u0 * (ws.length - reveal + 2.2)
            ws.forEach((w, i) => {
                const x = clamp((head - i) / 2.2)
                const u = x * x * (3 - 2 * x)
                const to = w.dataset.a ? pal.acc : pal.ink
                const c = pal.dim.map((d, k) => Math.round(d + (to[k] - d) * u))
                w.style.filter = u > 0.995 ? 'none' : `blur(${((1 - u) * 8).toFixed(2)}px)`
                w.style.opacity = (0.22 + 0.78 * u).toFixed(3)
                w.style.color = `rgb(${c[0]},${c[1]},${c[2]})`
                if (w.dataset.a) w.style.setProperty('--mark', `rgba(233,254,73,${(u * 0.9).toFixed(3)})`)
            })
            if (fill) fill.style.width = `${(t * 100).toFixed(1)}%`
        }
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }

        update()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        // re-colour straight away when the theme switches
        const mo = new MutationObserver(onScroll)
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
            mo.disconnect()
            if (frame) cancelAnimationFrame(frame)
        }
    }, [text, reveal])

    return (
        <section ref={rootRef} className={`scx ${className}`} style={{ '--scx-h': height }}>
            <div className="scx-sticky">
                <div className="container">
                    {label && <p className="scx-label">{label}</p>}
                    <Tag className="scx-text">{words}</Tag>
                    <div className="scx-bar" aria-hidden="true"><span /></div>
                </div>
            </div>
        </section>
    )
}

// props are plain strings/numbers, so skip re-renders when a parent updates on scroll
export default memo(ScrollCrawl)
