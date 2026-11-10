'use client'
import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { urlForImage } from "@/sanity/lib/image"

// Nested pages for each service (same links as the site menu)
const categoryMapping = {
    "Development Services": [
        { title: "Web Development Services", href: "/services/web-development-services" },
        { title: "Software Development", href: "/services/software-development" }
    ],
    "Digital Marketing (SEO & PPC)": [
        { title: "Digital Marketing Services", href: "/services/digital-marketing-services" },
        { title: "SEO Services", href: "/services/seo-services" }
    ],
    "AI Services (AI Videos, Filmmaking & Consulting)": [
        { title: "AI Strategy & Marketing", href: "/services/ai-strategy-marketing" },
        { title: "AI Film Making & Video Production", href: "/services/ai-film-making-video-production" },
        { title: "AI Automation", href: "/services/ai-automation-services" }
    ],
    "Designs & Branding": [
        { title: "Graphic Design & Branding", href: "/services/graphic-design-branding" },
        { title: "UI/UX Design", href: "/services/ui-ux-design" }
    ]
}

const serviceImage = (service) => {
    const t = (service.title || '').toLowerCase()
    if (/brand|design|creative/.test(t)) return '/assets/img/service/service-creative-branding.png'
    if (/\bai\b|film|video/.test(t)) return '/assets/img/service/service-ai.png'
    if (/market|seo|ppc/.test(t)) return '/assets/img/service/service-digital-marketing.png'
    if (/develop|software|web|app/.test(t)) return '/assets/img/service/service-development.png'
    return service.image && service.image.asset ? urlForImage(service.image).url() : (service.image || '/assets/img/service/service-development.png')
}

// "Digital Marketing (SEO & PPC)" -> "Digital Marketing"
const mainTitle = (title = '') => title.replace(/\s*\(.*\)\s*$/, '')
const pad = (n) => String(n).padStart(2, '0')

/**
 * Home "Services" section — accordion cards in the style of redstone.software:
 * big rows (diagonal arrow, title, number + tick counter). Hovering a closed row
 * lifts an oval fill from below and turns the arrow; clicking opens it (grid rows
 * 0fr -> 1fr) to show the nested service links, a details button and an image.
 * Rows slide up as they enter.
 */
const Service1 = ({ data }) => {
    const rootRef = useRef(null)
    const [active, setActive] = useState(0)

    const serviceData = data?.servicesList || [
        { _key: 1, title: "Development Services" },
        { _key: 2, title: "Digital Marketing (SEO & PPC)" },
        { _key: 3, title: "AI Services (AI Videos, Filmmaking & Consulting)" },
        { _key: 4, title: "Designs & Branding" },
    ]
    const total = serviceData.length

    useEffect(() => {
        const root = rootRef.current
        if (!root) return

        // rows slide up as they enter (data attribute so React re-renders never strip it)
        root.setAttribute('data-js', '')
        const rowIO = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return
                en.target.setAttribute('data-in', '')
                rowIO.unobserve(en.target)
            })
        }, { rootMargin: window.innerWidth > 767 ? '-50px' : '0px' })
        root.querySelectorAll('[data-slide]').forEach((el) => rowIO.observe(el))

        return () => rowIO.disconnect()
    }, [])

    return (
        <section className="service-section rs-section" ref={rootRef}>
            <div className="container">
                <div className="rs-head" data-slide>
                    <h2 className="rs-heading">Services</h2>
                    <p className="rs-lead">
                        {data?.description || 'Bringing AI, digital marketing, development, and design into one streamlined system—built to help businesses execute faster, stay consistent, and achieve measurable growth.'}
                    </p>
                </div>

                <div className="rs-list">
                    {serviceData.map((service, idx) => {
                        const subs = categoryMapping[service.title] || []
                        const href = subs[0]?.href || '/services'
                        const open = active === idx
                        return (
                            <div
                                key={service._key || idx}
                                className={`rs-card${open ? ' is-active' : ''}`}
                                data-slide
                                style={{ '--i': idx }}
                            >
                                <button
                                    type="button"
                                    className="rs-title"
                                    aria-expanded={open}
                                    onClick={() => setActive(open ? -1 : idx)}
                                >
                                    <i className="rs-arrow" aria-hidden="true">
                                        <svg viewBox="0 0 56 56" fill="none">
                                            <path d="M42.97 41.74L11.67 10.43" />
                                            <path d="M44.33 15.88V43.1H17.11" />
                                        </svg>
                                    </i>
                                    <span className="rs-name">{mainTitle(service.title)}</span>
                                    <span className="rs-counter" aria-hidden="true">
                                        <span className="rs-num">{pad(idx + 1)}</span>
                                        <span className="rs-lines">
                                            {Array.from({ length: Math.max(total, 9) }).map((_, l) => (
                                                <span key={l} className={`rs-line${l === idx ? ' is-active' : ''}`} />
                                            ))}
                                        </span>
                                    </span>
                                </button>

                                <div className="rs-inner">
                                    <div className="rs-content">
                                        <ul className="rs-sublist">
                                            {subs.map((s) => (
                                                <li key={s.href}>
                                                    <Link href={s.href} tabIndex={open ? 0 : -1}>{s.title}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                        <Link href={href} className="rs-btn" tabIndex={open ? 0 : -1}>
                                            <span className="rs-btn-text">View service details</span>
                                            <span className="rs-btn-icon" aria-hidden="true">
                                                <svg viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                                            </span>
                                        </Link>
                                        <Link href={href} className="rs-media" tabIndex={-1} aria-hidden="true">
                                            <img src={serviceImage(service)} alt="" loading="lazy" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="rs-all" data-slide>
                    <Link href="/services" className="rs-btn">
                        <span className="rs-btn-text">View all services</span>
                        <span className="rs-btn-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                    </Link>
                </div>
            </div>

            <style jsx global>{`
                .rs-section {
                    --rs-cubic: .5s cubic-bezier(0.65, 0, 0.35, 1);
                    --rs-ease: cubic-bezier(0.215, 0.61, 0.355, 1);
                    --rs-hair: color-mix(in srgb, var(--ink) 10%, transparent);
                    --rs-fill: color-mix(in srgb, #e9fe49 6%, var(--surface));
                    background: var(--surface);
                    color: var(--ink);
                    padding: 120px 0 130px;
                    position: relative;
                    overflow: visible !important;
                }
                /* same container as the navbar & the rest of the site, so edges line up */

                /* ---------- head ---------- */
                .rs-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; margin-bottom: 48px; }
                .rs-heading { margin: 0; font-family: var(--manrope), var(--jakarta), system-ui, sans-serif !important; font-size: clamp(2.8rem, 6vw, 5.5rem) !important; font-weight: 400 !important; line-height: 0.95; letter-spacing: -0.045em !important; text-transform: uppercase !important; color: var(--ink) !important; }
                .rs-lead { max-width: 440px; margin: 0; color: var(--ink-muted) !important; font-size: 16px; line-height: 1.6; }

                /* ---------- card ---------- */
                .rs-card { position: relative; display: grid; grid-template-rows: auto 0fr; align-content: start; border-bottom: 1px solid var(--rs-hair); transition: grid-template-rows var(--rs-cubic); }
                .rs-card:first-child { border-top: 1px solid var(--rs-hair); }
                .rs-card.is-active { grid-template-rows: auto 1fr; }

                .rs-title { all: unset; box-sizing: border-box; position: relative; overflow: hidden; isolation: isolate; cursor: pointer; display: flex; align-items: center; gap: 1.75rem; width: 100%; padding: 1.5rem 0; }
                .rs-title:focus-visible { outline: 1px solid var(--accent-text); outline-offset: -1px; }
                /* oval fill that rises from below and squares off on hover */
                .rs-title::before { content: ''; position: absolute; z-index: -1; top: 0; left: 0; width: 100%; height: 300%; transform: translateY(35%); border-radius: 100%; background: var(--rs-fill); transition: all 0.45s cubic-bezier(0.1, 0, 0.2, 1); }
                .rs-card:not(.is-active) .rs-title:hover::before { transform: translateY(0%); border-radius: 0; }

                .rs-arrow { display: inline-flex; width: 1em; height: 1em; flex-shrink: 0; font-size: clamp(1.5rem, 1.6vw + 0.6rem, 2.25rem); transition: transform var(--rs-cubic); }
                .rs-arrow svg { width: 100%; height: 100%; stroke: var(--ink); stroke-width: 2; stroke-linecap: square; transition: stroke 0.3s ease; }
                .rs-card.is-active .rs-arrow, .rs-card:not(.is-active) .rs-title:hover .rs-arrow { transform: rotate(45deg); }
                /* theme accent (lime on dark, ink on light) marks the open / hovered row */
                .rs-card.is-active .rs-arrow svg, .rs-title:hover .rs-arrow svg { stroke: var(--accent-text); }

                .rs-name { font-family: var(--manrope), var(--jakarta), system-ui, sans-serif; font-size: clamp(1.6rem, 1.6vw + 0.8rem, 2.4rem); font-weight: 400; line-height: 1.1; letter-spacing: -0.025em; color: var(--ink); transition: color 0.3s ease; }
                .rs-card.is-active .rs-name { color: var(--accent-text); }

                .rs-counter { margin-left: auto; display: inline-flex; align-items: center; gap: 1rem; flex-shrink: 0; min-height: 2.75rem; font-size: clamp(1.15rem, 0.8vw + 0.8rem, 1.5rem); line-height: 1.1; color: var(--ink); }
                .rs-num { font: inherit; color: inherit; font-variant-numeric: tabular-nums; transition: color 0.3s ease; }
                .rs-card.is-active .rs-num { color: var(--accent-text); }
                .rs-lines { display: inline-flex; align-items: center; gap: 0.7rem; }
                .rs-line { display: inline-block; width: 1px; height: 0.6rem; flex-shrink: 0; background: color-mix(in srgb, var(--ink) 35%, transparent); transition: height 0.3s ease, background 0.3s ease; }
                .rs-line.is-active { background: var(--ink); }
                .rs-card.is-active .rs-line.is-active, .rs-card:not(.is-active) .rs-title:hover .rs-line.is-active { height: 2.75rem; background: var(--accent-text); }

                /* ---------- expanded content ---------- */
                .rs-inner { overflow: hidden; min-height: 0; padding-inline: 2rem; margin-inline: -2rem; }
                .rs-content { display: grid; grid-template-columns: 0.5fr 0.42fr; justify-content: space-between; gap: 1.25rem 3rem; padding: 0.75rem 0 3rem; }
                .rs-sublist { grid-area: 1 / 1 / 2 / 2; align-self: start; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: auto auto; justify-content: space-between; gap: 0.75rem 1.5rem; font-size: 1.05rem; line-height: 1.3; }
                .rs-sublist li { position: relative; }
                .rs-sublist a { position: relative; display: inline-flex; gap: 0.5rem; padding-left: 20px; color: color-mix(in srgb, var(--ink) 70%, transparent) !important; text-decoration: none; transition: color 0.3s ease; }
                .rs-sublist a::before { content: ''; position: absolute; top: 0.38em; left: 0; width: 0.5rem; height: 0.5rem; border-radius: 50%; border: 1px solid color-mix(in srgb, var(--ink) 60%, transparent); transition: background 0.3s ease, border-color 0.3s ease; }
                .rs-sublist a::after { content: '→'; align-self: center; font-size: 0.95em; opacity: 0; visibility: hidden; transform: translateX(-1rem); transition: opacity 0.3s ease, transform 0.3s ease; }
                .rs-sublist a:hover { color: var(--ink) !important; }
                .rs-sublist a:hover::before { background: var(--accent-text); border-color: var(--accent-text); }
                .rs-sublist a:hover::after { opacity: 1; visibility: visible; transform: translateX(0); }

                .rs-media { grid-area: 1 / 2 / 3 / 3; position: relative; display: block; width: 100%; aspect-ratio: 76 / 48; overflow: hidden; background: #111; }
                .rs-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scale(1.08); transition: transform 1.2s var(--rs-ease); }
                .rs-card.is-active .rs-media img { transform: scale(1); }
                .rs-media:hover img { transform: scale(1.04) !important; }

                /* pill button + round icon, like the reference */
                .rs-btn { grid-area: 2 / 1 / 3 / 2; align-self: end; justify-self: start; display: inline-flex; align-items: center; text-decoration: none; }
                .rs-btn-text { display: inline-flex; align-items: center; height: 52px; padding: 0 26px; border-radius: 100px; background: var(--ink); color: var(--surface); font-size: 13px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; transition: background 0.3s ease, color 0.3s ease; }
                .rs-btn-icon { display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: 50%; background: var(--ink); transition: transform 0.45s var(--rs-ease), background 0.3s ease; }
                .rs-btn-icon svg { width: 22px; height: 22px; stroke: var(--surface); stroke-width: 1.6; }
                .rs-btn:hover .rs-btn-text, .rs-btn:hover .rs-btn-icon { background: #e9fe49; color: #0a0a0a; }
                .rs-btn:hover .rs-btn-icon svg { stroke: #0a0a0a; }
                .rs-btn:hover .rs-btn-icon { transform: translateX(6px); }
                .rs-all { display: flex; justify-content: flex-end; margin-top: 48px; }

                /* ---------- slide-up on enter (only once JS runs) ---------- */
                .rs-section[data-js] [data-slide] { opacity: 0; transform: translateY(50px); transition: opacity 0.8s var(--rs-ease) calc(var(--i, 0) * 80ms), transform 0.8s var(--rs-ease) calc(var(--i, 0) * 80ms), grid-template-rows var(--rs-cubic); }
                .rs-section[data-js] [data-slide][data-in] { opacity: 1; transform: none; }


                /* ---------- light theme ---------- */
                [data-theme="light"] .rs-btn:hover .rs-btn-text, [data-theme="light"] .rs-btn:hover .rs-btn-icon { background: #e9fe49; }
                [data-theme="light"] .rs-section { --rs-fill: color-mix(in srgb, #110f0c 5%, var(--surface)); }

                /* ---------- responsive ---------- */
                @media (max-width: 991px) {
                    .rs-section { padding: 80px 0 90px; }
                    .rs-head { flex-direction: column; align-items: flex-start; gap: 20px; margin-bottom: 40px; }
                    .rs-title { gap: 1.25rem; padding: 1.5rem 0.25rem; }
                    .rs-lines { display: none; }
                    .rs-content { grid-template-columns: 1fr; padding: 0.5rem 0.25rem 2.5rem; }
                    .rs-media { grid-area: auto; order: -1; }
                    .rs-sublist { grid-area: auto; grid-template-columns: 1fr; }
                    .rs-btn { grid-area: auto; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .rs-section[data-js] [data-slide] { opacity: 1; transform: none; transition: none; }
                    .rs-card, .rs-title::before, .rs-arrow, .rs-media img { transition: none; }
                }
            `}</style>
        </section>
    )
}

export default Service1
