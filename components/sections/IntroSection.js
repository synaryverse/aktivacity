'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'

// Big two-line headline. ** marks the accent (lime) words.
const HEADLINE = [['Your', 'AI-Powered', 'Digital'], ['**Growth**', '**Partner**']]
const DEFAULT_TEXT = 'Your AI-powered digital growth partner in Pakistan. We bring software development, digital marketing, branding and video production into one seamless system, so you launch faster and grow revenue.'
const VIDEO_SRC = '/A2.mp4'
const VIDEO_POSTER = '/assets/img/video/intro-showreel.jpg'

// scroll timeline of the pinned section (0..1)
const WORDS_RANGE = [0.03, 0.44]   // words sharpen
const GROW_RANGE = [0.52, 0.9]     // video grows from the corner to full screen
const FULL_AT = 0.97               // eased grow value from which the video counts as full screen
const WAVE = 4                     // how many words are mid-sharpening at once (wider = softer)
const DAMP = 0.085                 // per-frame easing toward the scroll position (lower = smoother/slower)

const clamp = (v) => Math.max(0, Math.min(1, v))
const smooth = (v) => v * v * (3 - 2 * v)
const easeInOut = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2)

function Words({ text, tone }) {
    const out = []
    text.split(/\s+/).filter(Boolean).forEach((w, i) => {
        if (i) out.push(' ')
        out.push(<span key={i} className="w" data-m={tone === 'muted' ? '1' : undefined}>{w}</span>)
    })
    return out
}

/**
 * Home "Who we are" (inspired by redstone.software, not a copy):
 * a huge uppercase headline, a short statement, and a showreel playing in the
 * bottom-right corner. The section holds on screen while you scroll: words sharpen
 * from blur, then the video grows from the corner until it fills the screen. While
 * it is full screen the navbar and floating buttons step aside so only the video
 * shows. The grow is a pure transform, so it stays smooth.
 */
export default function IntroSection({ data }) {
    const pinRef = useRef(null)
    const text = DEFAULT_TEXT

    useEffect(() => {
        const pin = pinRef.current
        if (!pin) return
        const html = document.documentElement
        const frameEl = pin.querySelector('.ws-sticky')
        const slot = pin.querySelector('.ws-slot')
        const media = pin.querySelector('.ws-media')
        const videoEl = pin.querySelector('video')
        const copy = pin.querySelector('.ws-copy')
        const chip = pin.querySelector('.ws-chip')
        const words = Array.from(pin.querySelectorAll('.w'))
        const fill = pin.querySelector('.ws-bar span')
        const small = window.matchMedia('(max-width: 991px)')
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        // load the (large) video only when the section gets close
        const loadIO = new IntersectionObserver(([en]) => {
            if (!en.isIntersecting || !videoEl) return
            if (!videoEl.getAttribute('src')) { videoEl.src = VIDEO_SRC; videoEl.play().catch(() => {}) }
            loadIO.disconnect()
        }, { rootMargin: '60% 0px' })
        loadIO.observe(pin)

        const palette = () => html.dataset.theme === 'light'
            ? { dim: [200, 195, 184], ink: [17, 15, 12], acc: [17, 15, 12], muted: [104, 98, 89] }
            : { dim: [70, 70, 66], ink: [255, 255, 255], acc: [233, 254, 73], muted: [168, 168, 162] }
        let pal = palette()

        // ---- words: only repaint those whose state changed; sharp words get no filter ----
        const last = new Float32Array(words.length).fill(-1)
        const paintWord = (w, i, u) => {
            const to = w.dataset.a ? pal.acc : w.dataset.m ? pal.muted : pal.ink
            const c = pal.dim.map((d, k) => Math.round(d + (to[k] - d) * u))
            w.style.filter = u >= 0.999 ? 'none' : `blur(${((1 - u) * 8).toFixed(2)}px)`
            w.style.opacity = u >= 0.999 ? '1' : (0.22 + 0.78 * u).toFixed(3)
            w.style.color = `rgb(${c[0]},${c[1]},${c[2]})`
            if (w.dataset.a) w.style.setProperty('--mark', `rgba(233,254,73,${(u * 0.9).toFixed(3)})`)
            last[i] = u
        }
        const updateWords = (t, force) => {
            const head = clamp((t - WORDS_RANGE[0]) / (WORDS_RANGE[1] - WORDS_RANGE[0])) * (words.length + WAVE)
            words.forEach((w, i) => {
                const u = smooth(clamp((head - i) / WAVE))
                if (force || Math.abs(u - last[i]) > 0.004) paintWord(w, i, u)
            })
            if (fill) fill.style.transform = `scaleX(${clamp(t / WORDS_RANGE[1]).toFixed(4)})`
        }

        // ---- full screen: hide navbar + floating buttons so only the video shows ----
        let isFull = false
        const setFull = (on) => {
            if (on === isFull) return
            isFull = on
            html.classList.toggle('ws-video-full', on)
        }

        // ---- video: full-frame layer moved & uniformly scaled onto the corner slot ----
        let geo = null
        const bar = pin.querySelector('.ws-bar')
        const measure = () => {
            const fw = frameEl.clientWidth, fh = frameEl.clientHeight
            slot.style.aspectRatio = `${fw} / ${fh}` // same ratio as the frame, so a uniform scale fits
            // line the video's bottom edge up with the progress line under the text
            if (bar) {
                const box = slot.offsetParent.getBoundingClientRect()
                const barBottom = bar.getBoundingClientRect().bottom - box.top
                slot.style.bottom = 'auto'
                slot.style.top = `${(barBottom - slot.offsetHeight).toFixed(1)}px`
            }
            const f = frameEl.getBoundingClientRect(), s = slot.getBoundingClientRect()
            geo = { x: s.left - f.left, y: s.top - f.top, s: s.width / fw }
        }
        const updateVideo = (t, onScreen) => {
            if (!geo) measure()
            const p = easeInOut(clamp((t - GROW_RANGE[0]) / (GROW_RANGE[1] - GROW_RANGE[0])))
            const sc = geo.s + (1 - geo.s) * p
            media.style.transform = `translate3d(${(geo.x * (1 - p)).toFixed(2)}px, ${(geo.y * (1 - p)).toFixed(2)}px, 0) scale(${sc.toFixed(5)})`
            copy.style.opacity = (1 - clamp(p * 1.6)).toFixed(3)
            copy.style.transform = `translate3d(0, ${(-30 * p).toFixed(1)}px, 0)`
            chip.style.opacity = (1 - clamp(p * 3)).toFixed(3)
            setFull(onScreen && p >= FULL_AT)
        }
        const clearVideo = () => {
            ;[media, copy, chip].forEach((el) => { el.style.transform = ''; el.style.opacity = '' })
            slot.style.aspectRatio = ''
            slot.style.top = ''
            slot.style.bottom = ''
            geo = null
        }

        const progress = () => {
            const r = pin.getBoundingClientRect()
            const span = r.height - window.innerHeight
            return span <= 0 ? 1 : clamp(-r.top / span)
        }

        if (reduce) { updateWords(1, true); pin.setAttribute('data-ready', ''); return () => loadIO.disconnect() }

        // The animation does not jump to the scroll position: a damped value glides toward it
        // every frame, so even a fast wheel flick plays out smoothly.
        let frame = 0
        let current = progress()
        let target = current
        const draw = (force) => {
            const r = pin.getBoundingClientRect()
            // "full screen" only while the pinned frame actually covers the viewport
            const covering = r.top <= 1 && r.bottom >= window.innerHeight - 1
            updateWords(current, force)
            updateVideo(current, covering)
        }
        const tick = () => {
            frame = 0
            if (small.matches) { updateWords(1, false); setFull(false); return } // mobile: static video
            const r = pin.getBoundingClientRect()
            if (r.bottom < -window.innerHeight || r.top > window.innerHeight * 2) { current = target = progress(); setFull(false); return }
            target = progress()
            current += (target - current) * DAMP
            if (Math.abs(target - current) < 0.0004) current = target
            draw(false)
            if (current !== target) frame = requestAnimationFrame(tick) // keep gliding until settled
        }
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(tick) }
        const render = (force) => {
            if (small.matches) { updateWords(1, true); setFull(false); return }
            current = target = progress()
            draw(force)
        }
        const onResize = () => { clearVideo(); render(true) }
        render(true)
        // re-align the video with the line whenever the text block changes size
        // (web fonts loading later make the headline taller and push the line down)
        let lastCopyH = copy.offsetHeight
        const copyRO = new ResizeObserver(() => {
            const h = copy.offsetHeight
            if (Math.abs(h - lastCopyH) < 1) return
            lastCopyH = h
            onResize()
        })
        copyRO.observe(copy)
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (copyRO) onResize() })
        pin.setAttribute('data-ready', '') // video layer is now placed: reveal it
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onResize)
        small.addEventListener('change', onResize)
        const themeObs = new MutationObserver(() => { pal = palette(); render(true) })
        themeObs.observe(html, { attributes: true, attributeFilter: ['data-theme'] })

        return () => {
            if (frame) cancelAnimationFrame(frame)
            copyRO.disconnect()
            loadIO.disconnect()
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onResize)
            small.removeEventListener('change', onResize)
            themeObs.disconnect()
            html.classList.remove('ws-video-full')
        }
    }, [])

    return (
        <section className="intro-section ws-pin" ref={pinRef}>
            <div className="ws-sticky">
                <div className="container ws-container">
                    <div className="ws-copy">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                            {data?.tagline || 'WHO WE ARE'}
                        </div>
                        <h2 className="ws-headline">
                            {HEADLINE.map((line, li) => (
                                <span className="ws-line" key={li}>
                                    {line.map((word, wi) => {
                                        const accent = word.startsWith('**')
                                        return (
                                            <span key={wi}>
                                                {wi ? ' ' : ''}
                                                <span className="w" data-a={accent ? '1' : undefined}>{word.replace(/\*\*/g, '')}</span>
                                            </span>
                                        )
                                    })}
                                </span>
                            ))}
                        </h2>
                        <div className="ws-bottom">
                            <p className="ws-text"><Words text={text} /></p>
                            <Link href="/services" className="ws-btn">
                                <span className="ws-btn-text">Explore our services</span>
                                <span className="ws-btn-icon" aria-hidden="true"><i className="fas fa-arrow-right" /></span>
                            </Link>
                            <div className="ws-bar" aria-hidden="true"><span /></div>
                        </div>
                    </div>

                    {/* where the video starts: bottom-right corner */}
                    <div className="ws-slot" aria-hidden="true" />
                </div>

                {/* full-frame video layer, transformed onto the slot and grown to full screen */}
                <div className="ws-media">
                    <video muted loop playsInline autoPlay preload="none" poster={VIDEO_POSTER} aria-label="Aktivacity showreel" />
                    <span className="ws-chip"><i className="fas fa-play" aria-hidden="true" /> Showreel</span>
                </div>
            </div>

            <style jsx global>{`
                /* the theme sets "section { overflow: hidden }", which would stop the sticky frame */
                .ws-pin { position: relative; height: 620vh; overflow: visible !important; background: var(--surface); }
                .ws-sticky { position: sticky; top: 0; height: 100vh; overflow: hidden; }
                .ws-container { position: relative; height: 100%; display: flex; flex-direction: column; justify-content: center; padding-top: 90px; padding-bottom: 48px; }
                .ws-copy { position: relative; z-index: 1; text-align: left; will-change: opacity, transform; }

                /* big two-line headline */
                .ws-headline { margin: 0 0 6vh; font-size: clamp(2.8rem, 6.2vw, 6.6rem) !important; font-weight: 500 !important; line-height: 1 !important; letter-spacing: -0.04em !important; text-transform: none !important; text-align: left; }
                .ws-line { display: block; white-space: nowrap; }
                .ws-headline span { font: inherit; letter-spacing: inherit; line-height: inherit; transition: none; }

                .ws-bottom { max-width: 560px; }
                .ws-text { margin: 0 0 28px; font-size: clamp(1rem, 1.15vw, 1.15rem); font-weight: 400; line-height: 1.6; text-align: left; }
                /* the theme gives every span 16px + a 0.4s transition; words must inherit and update per frame */
                .ws-pin .w { display: inline-block; font: inherit; letter-spacing: inherit; transition: none; }
                [data-theme="light"] .ws-pin .w[data-a] { background: linear-gradient(transparent 62%, var(--mark, transparent) 62%) !important; }

                .ws-btn { display: inline-flex; align-items: center; text-decoration: none; }
                .ws-btn-text { display: inline-flex; align-items: center; height: 50px; padding: 0 24px; border-radius: 100px; background: var(--ink); color: var(--surface) !important; font-size: 13px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; transition: background 0.3s ease, color 0.3s ease; }
                .ws-btn-icon { display: inline-flex; align-items: center; justify-content: center; width: 50px; height: 50px; border-radius: 50%; background: var(--ink); color: var(--surface); font-size: 14px; transition: transform 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), background 0.3s ease, color 0.3s ease; }
                .ws-btn:hover .ws-btn-text, .ws-btn:hover .ws-btn-icon { background: #e9fe49; color: #0a0a0a !important; }
                .ws-btn:hover .ws-btn-icon { transform: translateX(6px); }

                .ws-bar { position: relative; width: min(420px, 60vw); height: 1px; margin-top: 30px; background: color-mix(in srgb, var(--ink) 8%, transparent); }
                .ws-bar span { position: absolute; inset: 0; background: var(--accent-text); transform: scaleX(0); transform-origin: left center; transition: none; }

                /* start box for the video (bottom-right); aspect ratio set from the frame in JS */
                .ws-slot { position: absolute; right: 12px; bottom: 48px; width: clamp(200px, 19vw, 320px); aspect-ratio: 16 / 9; pointer-events: none; }

                /* square-cornered video layer */
                .ws-media { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 2; overflow: hidden; transform-origin: 0 0; will-change: transform; background: #0a0a0a; contain: paint; }
                .ws-pin:not([data-ready]) .ws-media { opacity: 0; }
                .ws-media video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
                .ws-chip { position: absolute; left: 3%; top: 4%; z-index: 1; display: inline-flex; align-items: center; gap: 0.6em; padding: 0.55em 1.1em; border-radius: 100px; background: rgba(0, 0, 0, 0.55); color: #fff; font-size: clamp(40px, 4.4vw, 72px); font-weight: 500; letter-spacing: 0.02em; backdrop-filter: blur(6px); transition: none; }
                .ws-chip i { color: #e9fe49; font-size: 0.7em; }

                /* while the video fills the screen: navbar, quote tab and back-to-top step aside */
                html.ws-video-full .header-section,
                html.ws-video-full .floating-quote-btn,
                html.ws-video-full #progress { opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }
                /* (navbar and quote tab already carry an inline "transition: all", so they fade) */
                #progress { transition: opacity 0.35s ease, visibility 0.35s ease; }

                /* tablet / mobile: no pin, video sits under the text */
                @media (max-width: 991px) {
                    .ws-pin { height: auto; }
                    .ws-sticky { position: relative; height: auto; overflow: visible; }
                    .ws-container { padding-top: 80px; padding-bottom: 40px; }
                    .ws-headline { font-size: clamp(2.6rem, 11vw, 4rem) !important; margin-bottom: 32px; }
                    .ws-line { white-space: normal; }
                    .ws-slot { display: none; }
                    .ws-media { position: relative; width: auto; height: auto; aspect-ratio: 16 / 9; margin: 0 12px 80px; transform: none !important; }
                    .ws-chip { font-size: 14px; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .ws-pin { height: auto; }
                    .ws-sticky { position: relative; height: auto; }
                    .ws-media { position: relative; aspect-ratio: 16 / 9; height: auto; }
                }
            `}</style>
        </section>
    )
}
