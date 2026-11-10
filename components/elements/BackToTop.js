'use client'
import { useEffect, useRef } from "react"

/*
 * Back-to-top button with a scroll-progress ring: the lime ring fills as the page
 * is scrolled (0% at the top, full at the bottom). Updated straight on the DOM
 * inside requestAnimationFrame, so scrolling never re-renders React.
 * Styles: public/assets/css/back-to-top.css
 */
export default function BackToTop({ target }) {
    const btnRef = useRef(null)
    const ringRef = useRef(null)

    useEffect(() => {
        let raf = 0
        const update = () => {
            raf = 0
            const btn = btnRef.current
            if (!btn) return
            const max = document.documentElement.scrollHeight - window.innerHeight
            const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
            if (ringRef.current) ringRef.current.style.strokeDashoffset = String(100 - p * 100)
            btn.classList.toggle("is-visible", window.scrollY > 100)
            btn.setAttribute("aria-valuenow", String(Math.round(p * 100)))
        }
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }

        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => {
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
            cancelAnimationFrame(raf)
        }
    }, [])

    const handleClick = () => {
        const el = target && document.querySelector(target)
        window.scrollTo({ top: el ? el.offsetTop : 0, behavior: "smooth" })
    }

    return (
        <button
            type="button"
            id="progress"
            ref={btnRef}
            className="btt"
            onClick={handleClick}
            aria-label="Back to top"
        >
            <svg className="btt-ring" viewBox="0 0 48 48" aria-hidden="true">
                <circle className="btt-track" cx="24" cy="24" r="22" pathLength="100" />
                <circle className="btt-fill" ref={ringRef} cx="24" cy="24" r="22" pathLength="100" />
            </svg>
            <svg className="btt-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
        </button>
    )
}
