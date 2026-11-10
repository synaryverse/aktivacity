'use client'
import { useEffect, useRef } from "react"
import Link from "next/link"

/*
 * Scroll-stacking case / use-case cards (styles: public/assets/css/case-study-stack.css).
 * Each card pins near the top and the next one slides over it.
 *
 * items: [{ category, title, desc, image, link?, tags?: string[], bullets?: string[], icon? }]
 *  - bullets → "Label: text" lines shown as a labelled list (replaces the info row)
 *  - link  → shows the "View case study" button and makes the image clickable
 *  - tags  → shows the "Services" column in the info row
 */
const pad = (n) => String(n).padStart(2, '0')

export default function CaseStackCards({ items = [], ctaLabel = 'View case study' }) {
    const listRef = useRef(null)

    useEffect(() => {
        const list = listRef.current
        if (!list) return
        const cards = Array.from(list.querySelectorAll('.csx-card'))

        // Reveal each card's text once it scrolls into view
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('is-in')
                    io.unobserve(e.target)
                }
            })
        }, { threshold: 0.3 })
        cards.forEach((c) => io.observe(c))

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            cards.forEach((c) => c.classList.add('is-in'))
            return () => io.disconnect()
        }

        let frame = 0
        const update = () => {
            frame = 0
            const vh = window.innerHeight
            cards.forEach((card, i) => {
                const inner = card.firstElementChild
                const img = card.querySelector('.csx-frame img')
                const rect = card.getBoundingClientRect()

                // gentle parallax on the image while the card travels up the screen
                if (img) {
                    const t = Math.min(1, Math.max(-1, (rect.top + rect.height / 2 - vh / 2) / vh))
                    img.style.transform = `translate3d(0, ${t * 6}%, 0) scale(1.12)`
                }

                // shrink and dim a pinned card as the next one slides over it
                const next = cards[i + 1]
                if (!next || !inner) return
                const stickTop = parseFloat(getComputedStyle(card).top) || 0
                const nextTop = next.getBoundingClientRect().top
                const p = Math.min(1, Math.max(0, (vh - nextTop) / (vh - stickTop)))
                inner.style.transform = `scale(${1 - p * 0.06})`
                inner.style.filter = `brightness(${1 - p * 0.5})`
            })
        }
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }

        update()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            io.disconnect()
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
            if (frame) cancelAnimationFrame(frame)
        }
    }, [items.length])

    const total = pad(items.length)

    return (
        <div className="csx-list" ref={listRef}>
            {items.map((item, i) => {
                const title = item.title || 'Case Study Title'
                const category = item.category || 'Case Study'
                const tags = Array.isArray(item.tags) ? item.tags.filter(Boolean) : []
                const bullets = Array.isArray(item.bullets) ? item.bullets.filter(Boolean) : []
                const Frame = item.link ? Link : 'div'
                const frameProps = item.link ? { href: item.link, 'aria-label': `Open ${title}`, tabIndex: -1 } : {}
                return (
                    <article key={item._key || i} className="csx-card" style={{ top: `calc(110px + ${i * 22}px)` }}>
                        <div className="csx-inner">
                            <div className="csx-text">
                                <div className="csx-meta csx-rise">
                                    <span className="csx-cat">{category}</span>
                                    <span className="csx-progress" aria-label={`${i + 1} of ${items.length}`}>
                                        <span className="csx-count">{pad(i + 1)}<em>/{total}</em></span>
                                        <span className="csx-bars">
                                            {items.map((_, b) => <span key={b} className={b <= i ? 'is-on' : ''} />)}
                                        </span>
                                    </span>
                                </div>

                                <div className="csx-body">
                                    <h3 className="csx-title csx-rise">
                                        {item.link ? <Link href={item.link}>{title}</Link> : <span>{title}</span>}
                                    </h3>
                                    {item.desc && <p className="csx-desc csx-rise">{item.desc}</p>}
                                </div>

                                {bullets.length > 0 ? (
                                    <dl className="csx-points csx-rise">
                                        {bullets.map((b, k) => {
                                            const m = String(b).match(/^([^:]{2,24}):\s*(.+)$/)
                                            return (
                                                <div key={k}>
                                                    {m && <dt>{m[1]}</dt>}
                                                    <dd>{m ? m[2] : b}</dd>
                                                </div>
                                            )
                                        })}
                                    </dl>
                                ) : (
                                    <dl className="csx-info csx-rise">
                                        <div>
                                            <dt>Category</dt>
                                            <dd>{category}</dd>
                                        </div>
                                        {tags.length > 0 && (
                                            <div>
                                                <dt>Services</dt>
                                                <dd>{tags.join(' · ')}</dd>
                                            </div>
                                        )}
                                    </dl>
                                )}

                                {item.link && (
                                    <div className="csx-foot csx-rise">
                                        <Link href={item.link} className="csx-link">
                                            <span className="csx-link-label">{ctaLabel}</span>
                                            <span className="csx-link-arrow"><i className="fas fa-arrow-right" /></span>
                                        </Link>
                                    </div>
                                )}
                            </div>

                            <div className="csx-media">
                                <Frame className="csx-frame" {...frameProps}>
                                    <img src={item.image} alt={title} loading="lazy" />
                                    <span className="csx-chip">
                                        <i className={`fas ${item.icon || 'fa-wand-magic-sparkles'}`} />
                                        {category}
                                    </span>
                                    {item.link && <span className="csx-open"><i className="fas fa-arrow-up-right" /></span>}
                                </Frame>
                            </div>
                        </div>
                    </article>
                )
            })}
        </div>
    )
}
