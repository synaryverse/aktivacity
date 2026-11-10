'use client'
import Layout from "@/components/layout/Layout"
import { useState, useEffect, useRef } from 'react'
import ShowcaseSlider from '@/components/elements/ShowcaseSlider'
import WebDevelopmentTestimonialCarousel from '@/components/elements/WebDevelopmentTestimonialCarousel'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/* ===========================================================================
   Content
   Paragraphs use **double asterisks** for accent words (they resolve to lime).
   =========================================================================== */
const PHILOSOPHY = 'We build websites and web apps that stay **fast**, **secure**, **easy to manage** and ready to **scale** with your business. Built in Karachi, **never a template**.'

const CAPABILITIES = [
    {
        id: 'websites', title: 'Custom Websites', diagram: 'website',
        text: 'Responsive, conversion-focused websites built around your brand. Every layout is designed to turn **clicks into customers** and to load **under a second** on every device.',
    },
    {
        id: 'webapps', title: 'Web Applications', diagram: 'architecture',
        text: 'Enterprise platforms and SaaS tools engineered to **scale**. Clean architecture, secure backends and seamless **API integrations** working as one connected system.',
    },
    {
        id: 'ecommerce', title: 'E-Commerce Stores', diagram: 'commerce',
        text: 'Shopify, custom stores and multi-vendor marketplaces **designed to sell**. Secure payment gateways, optimised product pages and checkouts that **reduce abandonment**.',
    },
    {
        id: 'mobile', title: 'Mobile Apps', diagram: 'mobile',
        text: 'Native iOS and Android apps built for **performance** and delight, from architecture and UI design to launch and **post-launch support**.',
    },
    {
        id: 'uiux', title: 'UI/UX Design', diagram: 'wireframe',
        text: 'Research-led wireframes and interactive prototypes, tested and refined until every touchpoint feels **intuitive** and **converts**.',
    },
    {
        id: 'cms', title: 'CMS Development', diagram: 'cms',
        text: 'WordPress, custom and headless CMS builds with Contentful or Sanity that give your team **full control**, publishing without the **technical headaches**.',
    },
]

const PROCESS_TEXT = 'Requirements analysis and **UI/UX prototyping**, then agile development, **testing & QA** across devices, and secure cloud deployment with **ongoing maintenance**.'

const TOOLS = ['flutter', 'kotlin', 'laravel', 'nodejs', 'python', 'react-native', 'shopify-logo', 'swift', 'webflow', 'wordpress-logo']

const PROBLEMS = [
    { stat: '67%', title: 'Outdated or slow websites', text: 'Poor performance drives 67% of users away within 3 seconds.' },
    { stat: 'UX', title: 'Low engagement & conversions', text: 'Bad UI/UX design limits business growth and revenue.' },
    { stat: '58%', title: 'No mobile optimisation', text: '58% of traffic abandons non-responsive platforms.' },
    { stat: '10×', title: 'Scalability issues', text: 'Systems fail as traffic grows without proper architecture.' },
]

const WHY = [
    { title: 'Experienced web team', desc: 'Years of hands-on experience building websites and applications for businesses across Pakistan — we know what works in your market.' },
    { title: 'Modern stack, built to scale', desc: "React, Next.js and Node.js — the same technologies powering the world's fastest, most scalable products." },
    { title: 'Mobile-first performance', desc: 'Optimised for speed, Core Web Vitals and flawless performance on every device — because slow websites lose customers.' },
    { title: 'Agile, fully transparent', desc: "No black boxes: a clear roadmap, weekly deliverables and constant communication, so you're always in control." },
    { title: 'Local insight, global standards', desc: 'Deep understanding of the Pakistani market with code quality and design standards that compete globally.' },
    { title: 'Support after launch', desc: 'Maintenance, updates and technical support after launch, so your digital product keeps growing.' },
]

const FAQS = [
    { q: 'How long does web development take in Pakistan?', a: 'The timeline for web development depends on the complexity and scope of your project. A simple business or portfolio website typically takes 4 to 6 weeks from design to launch. Custom web applications and SaaS platforms require 3 to 6 months, covering architecture, development, testing, and deployment. Mobile app development — both iOS and Android — generally takes 12 to 20 weeks. At our Karachi-based agency, we share a clear project timeline before work begins so you always know exactly where your project stands.' },
    { q: 'Do you build mobile-friendly websites in Pakistan?', a: 'Yes — every website we develop is fully mobile-friendly by default. We follow a mobile-first development approach, meaning your site is designed and optimized for smartphones before scaling up to desktop. All our builds include responsive web design that adapts seamlessly across all screen sizes and devices. We also integrate Progressive Web App (PWA) capabilities, allowing your website to function like a native app — fast, offline-capable, and installable — giving Pakistani users the best possible experience on any device.' },
    { q: 'Do you offer web development services across Pakistan?', a: "Yes — while our headquarters is based in Karachi, we actively serve clients across all major cities including Lahore, Islamabad, and Faisalabad. Our remote delivery model means geography is never a barrier — we work with businesses from every corner of Pakistan through streamlined digital collaboration, regular video calls, and project management tools that keep communication clear and efficient. Whether you're a startup in Islamabad or an enterprise in Lahore, we deliver the same quality of service." },
    { q: 'Can you develop custom web applications for my business?', a: 'Absolutely. We specialize in building fully custom web applications tailored to your specific business processes and goals. Our team develops scalable backend systems using modern frameworks, with clean code architecture built to handle growth. We handle complex third-party API integrations — payment gateways, CRMs, ERPs, and more — to make your application work as one connected platform. All our web applications are deployed on cloud infrastructure, ensuring high availability, security, and performance for businesses operating in Pakistan and beyond.' },
    { q: 'Do you provide ongoing support after website launch?', a: "Yes — our relationship doesn't end at launch. We offer comprehensive monthly maintenance packages that include regular security updates, bug fixes, and software upgrades to keep your website protected and up to date. Our team also provides continuous performance monitoring, ensuring fast load times and a smooth user experience at all times. Whether you need minor content updates or major feature additions down the road, our support plans are flexible and designed to grow with your business needs." },
    { q: 'How much does web development cost in Pakistan?', a: 'Web development costs in Pakistan vary based on project type and complexity. A basic business website typically ranges from PKR 50,000 to PKR 150,000. A custom web application or e-commerce store can range from PKR 200,000 to PKR 800,000 or more, depending on features and integrations. Mobile app development is generally priced between PKR 300,000 and PKR 1,500,000 for a fully custom native app. We provide detailed proposals with transparent pricing after understanding your specific requirements — no hidden charges, no surprises.' },
    { q: 'Which is the best web development company in Karachi, Pakistan?', a: 'The best web development company for your business is one that combines technical expertise, industry experience, and a deep understanding of the Pakistani market. Our Karachi-based agency offers end-to-end web and app development services — from custom website design and e-commerce development to mobile apps and CMS solutions. We have delivered projects for businesses across retail, real estate, healthcare, and e-commerce sectors throughout Pakistan, with a proven track record of on-time delivery and measurable results.' },
    { q: 'Should I choose WordPress or a custom website for my business in Pakistan?', a: 'Both are valid options — the right choice depends on your business needs and budget. WordPress is ideal for blogs, small business websites, and content-heavy platforms. It is cost-effective, easy to manage, and has a large ecosystem of plugins. A custom-built website is the better choice when you need unique functionality, complex integrations, high performance, or a scalable web application that WordPress cannot accommodate. For most small to medium businesses in Pakistan, we recommend starting with WordPress and migrating to a custom solution as your business grows.' },
    { q: 'What is the difference between a website and a web application?', a: 'A website is primarily informational — it presents your brand, services, and content to visitors, like a digital brochure or blog. A web application is interactive and functional — it allows users to log in, manage data, process transactions, and perform complex tasks, like an online store, booking system, or project management tool. In Pakistan, many growing businesses start with a website and later invest in a custom web application as their operations scale. Our team develops both, and we help you determine which solution best fits your current and future business needs.' },
    { q: 'Do I need a mobile app or is a website enough for my business in Pakistan?', a: "For most Pakistani businesses, a well-optimized, mobile-first website is the strongest starting point. It covers the majority of your audience across all devices without the added cost of app development. However, a dedicated mobile app becomes valuable when you need push notifications, offline functionality, loyalty programs, or a highly personalized user experience — common in e-commerce, food delivery, health, and fintech sectors. The best approach depends on your audience behavior, business model, and growth stage. We consult with you to recommend the right solution — whether that's a PWA, a native app, or both." },
]

// film-grain noise (kept out of the styled-jsx block on purpose, see .wd-grain)
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const pad = (n) => String(n).padStart(2, '0')
const openQuote = (e) => { if (e) e.preventDefault(); window.dispatchEvent(new Event('openQuoteModal')) }

/* ===========================================================================
   Building blocks
   =========================================================================== */

// Paragraph whose words un-blur as you scroll ("crawl"). range = progress window "start,end".
function Crawl({ text, range = '0.1,0.78', className = '' }) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean)
    const words = []
    parts.forEach((p, pi) => {
        const accent = p.startsWith('**')
        p.replace(/\*\*/g, '').split(/(\s+)/).forEach((w, wi) => {
            if (!w) return
            if (/^\s+$/.test(w)) words.push(' ')
            else words.push(<span key={`${pi}-${wi}`} className="w" data-a={accent ? '1' : undefined}>{w}</span>)
        })
    })
    return <p className={`crawl ${className}`} data-range={range}>{words}</p>
}

// Line diagrams: every .draw element is traced with stroke-dashoffset as the card scrolls
const A = 'st-a' // accent stroke
function Diagram({ type }) {
    const t = (x, y, s, cls = 'tx-2') => <text className={`draw ${cls}`} data-fade x={x} y={y}>{s}</text>
    const common = { className: 'wd-card__svg', viewBox: '0 0 420 340', fill: 'none' }
    switch (type) {
        case 'website':
            return (
                <svg {...common} role="img" aria-label="Diagram: a responsive website with performance scores">
                    <rect className={`draw ${A}`} x="40" y="30" width="340" height="200" rx="10" />
                    <path className="draw st-2" d="M40 64 H380" />
                    <circle className="draw fl-a" data-fade cx="62" cy="47" r="3" />
                    <circle className="draw fl-2" data-fade cx="76" cy="47" r="3" />
                    <circle className="draw fl-2" data-fade cx="90" cy="47" r="3" />
                    <rect className="draw st-1" x="64" y="88" width="170" height="12" rx="6" />
                    <rect className="draw st-3" x="64" y="112" width="250" height="10" rx="5" />
                    <rect className="draw st-3" x="64" y="132" width="210" height="10" rx="5" />
                    <rect className={`draw ${A}`} x="64" y="172" width="110" height="28" rx="14" />
                    <rect className="draw st-2" x="290" y="150" width="66" height="60" rx="8" />
                    <path className="draw st-3" d="M40 272 H380" />
                    <path className={`draw ${A} sw-2`} d="M40 272 L118 272" />
                    {t(40, 300, 'LCP 0.8s', 'tx-a')}
                    {t(150, 300, 'SEO 100')}
                    {t(262, 300, 'MOBILE ✓')}
                </svg>
            )
        case 'architecture':
            return (
                <svg {...common} role="img" aria-label="Diagram: frontend, API and auth over a database">
                    <rect className={`draw ${A}`} x="60" y="30" width="300" height="62" rx="8" />
                    <rect className="draw st-1" x="20" y="140" width="170" height="62" rx="8" />
                    <rect className="draw st-1" x="230" y="140" width="170" height="62" rx="8" />
                    <rect className="draw st-3" x="110" y="250" width="200" height="62" rx="8" />
                    <path className="draw st-2" d="M150 92 V116 H105 V140" />
                    <path className="draw st-2" d="M270 92 V116 H315 V140" />
                    <path className="draw st-2" d="M105 202 V226 H210 V250" />
                    <path className="draw st-2" d="M315 202 V226 H210 V250" />
                    <circle className="draw fl-a" data-fade cx="210" cy="61" r="3" />
                    {t(76, 66, 'frontend')}
                    {t(36, 176, 'api')}
                    {t(246, 176, 'auth')}
                    {t(126, 286, 'database', 'tx-3')}
                </svg>
            )
        case 'commerce':
            return (
                <svg {...common} role="img" aria-label="Diagram: products flowing into a cart and a secure checkout">
                    {[30, 150, 270].map((x, i) => (
                        <g key={x}>
                            <rect className={`draw ${i === 1 ? A : 'st-1'}`} x={x} y="30" width="120" height="120" rx="10" />
                            <rect className="draw st-3" x={x + 16} y="46" width="88" height="56" rx="6" />
                            <rect className="draw st-2" x={x + 16} y="114" width="60" height="8" rx="4" />
                        </g>
                    ))}
                    <path className="draw st-2" d="M90 150 V186 H210 V214" />
                    <path className={`draw ${A}`} d="M210 150 V214" />
                    <path className="draw st-2" d="M330 150 V186 H210" />
                    <rect className="draw st-1" x="130" y="214" width="160" height="50" rx="8" />
                    <rect className={`draw ${A}`} x="150" y="286" width="120" height="30" rx="15" />
                    <circle className="draw fl-a" data-fade cx="168" cy="301" r="3" />
                    {t(146, 244, 'cart · 3 items')}
                    {t(180, 305, 'checkout', 'tx-a')}
                    {t(300, 305, 'paid ✓', 'tx-3')}
                </svg>
            )
        case 'mobile':
            return (
                <svg {...common} role="img" aria-label="Diagram: a mobile app shipping to iOS and Android">
                    <rect className="draw st-1" x="140" y="20" width="140" height="300" rx="22" />
                    <rect className="draw st-3" x="190" y="34" width="40" height="8" rx="4" />
                    {[66, 116, 166, 216].map((y, i) => (
                        <g key={y}>
                            <rect className={`draw ${i === 0 ? A : i < 2 ? 'st-1' : 'st-3'}`} x="158" y={y} width="104" height="38" rx="8" />
                            <circle className={`draw ${i === 0 ? 'fl-a' : 'fl-2'}`} data-fade cx="174" cy={y + 19} r="3" />
                        </g>
                    ))}
                    <rect className="draw st-2" x="186" y="282" width="48" height="6" rx="3" />
                    <path className="draw st-2" d="M140 120 H80 V260 H140" />
                    <path className="draw st-2" d="M280 170 H340 V60" />
                    <path className={`draw ${A}`} d="M326 46 a14 14 0 0 1 28 0 v14 h-28 z" />
                    {t(54, 284, 'android')}
                    {t(320, 92, 'ios', 'tx-a')}
                    {t(300, 30, 'push', 'tx-3')}
                </svg>
            )
        case 'wireframe':
            return (
                <svg {...common} role="img" aria-label="Diagram: a wireframe turning into a prototype">
                    <rect className="draw st-1" x="30" y="40" width="170" height="250" rx="12" />
                    <rect className="draw st-3" x="48" y="62" width="134" height="70" rx="6" />
                    <path className="draw st-3" d="M48 62 L182 132 M182 62 L48 132" />
                    <rect className="draw st-3" x="48" y="148" width="100" height="8" rx="4" />
                    <rect className="draw st-3" x="48" y="166" width="134" height="8" rx="4" />
                    <rect className="draw st-3" x="48" y="184" width="120" height="8" rx="4" />
                    <rect className="draw st-2" x="48" y="226" width="74" height="26" rx="13" />
                    <path className="draw st-2" d="M210 165 H226" />
                    <path className={`draw ${A}`} d="M226 158 L236 165 L226 172" />
                    <rect className={`draw ${A}`} x="246" y="40" width="150" height="250" rx="12" />
                    <rect className="draw st-1" x="262" y="62" width="118" height="70" rx="6" />
                    <rect className="draw st-1" x="262" y="148" width="90" height="8" rx="4" />
                    <rect className="draw st-2" x="262" y="166" width="118" height="8" rx="4" />
                    <rect className={`draw ${A}`} x="262" y="226" width="74" height="26" rx="13" />
                    <path className={`draw ${A}`} d="M318 248 l10 24 l4 -10 l10 -4 z" />
                    {t(30, 320, 'wireframe', 'tx-3')}
                    {t(246, 320, 'prototype', 'tx-a')}
                </svg>
            )
        case 'cms':
            return (
                <svg {...common} role="img" aria-label="Diagram: content blocks publishing to a live page">
                    <rect className="draw st-1" x="30" y="40" width="150" height="260" rx="10" />
                    <rect className={`draw ${A}`} x="46" y="58" width="118" height="40" rx="6" />
                    <rect className="draw st-2" x="46" y="110" width="118" height="70" rx="6" />
                    <rect className="draw st-2" x="46" y="192" width="118" height="40" rx="6" />
                    <rect className="draw st-3" x="46" y="244" width="118" height="40" rx="6" />
                    <path className="draw st-2" d="M180 170 H232" />
                    <path className={`draw ${A}`} d="M224 162 L234 170 L224 178" />
                    <rect className="draw st-1" x="244" y="40" width="150" height="260" rx="10" />
                    <path className="draw st-3" d="M244 70 H394" />
                    <rect className={`draw ${A}`} x="260" y="86" width="96" height="10" rx="5" />
                    <rect className="draw st-2" x="260" y="108" width="118" height="70" rx="6" />
                    <rect className="draw st-3" x="260" y="192" width="118" height="8" rx="4" />
                    <rect className="draw st-3" x="260" y="210" width="100" height="8" rx="4" />
                    {t(58, 82, 'title', 'tx-a')}
                    {t(58, 150, 'media')}
                    {t(58, 216, 'text')}
                    {t(196, 160, 'publish', 'tx-3')}
                    {t(260, 324, 'live page ✓', 'tx-a')}
                </svg>
            )
        case 'process':
            return (
                <svg {...common} className="wd-card__svg wd-card__svg--wide" role="img" aria-label="Diagram: analyse, prototype, build, test and deploy">
                    {[['analyse', 30, 30], ['prototype', 230, 92], ['build', 30, 154], ['test & qa', 230, 216], ['deploy', 30, 278]].map(([label, x, y], i, arr) => (
                        <g key={label}>
                            <rect className={`draw ${i === arr.length - 1 ? A : 'st-1'}`} x={x} y={y} width="160" height="44" rx="8" />
                            <circle className={`draw ${i === arr.length - 1 ? 'fl-a' : 'fl-2'}`} data-fade cx={x + 18} cy={y + 22} r="3" />
                            {t(x + 32, y + 26, `${pad(i + 1)}  ${label}`, i === arr.length - 1 ? 'tx-a' : 'tx-2')}
                        </g>
                    ))}
                    <path className="draw st-2" d="M190 52 H210 V114 H230" />
                    <path className="draw st-2" d="M230 114 H210 V176 H190" />
                    <path className="draw st-2" d="M190 176 H210 V238 H230" />
                    <path className={`draw ${A}`} d="M230 238 H210 V300 H190" />
                </svg>
            )
        default:
            return null
    }
}

/* ===========================================================================
   Page
   =========================================================================== */
export default function WebApp() {
    const rootRef = useRef(null)
    const [openFaq, setOpenFaq] = useState(0)

    useEffect(() => {
        const root = rootRef.current
        if (!root) return
        const clamp = (v) => Math.max(0, Math.min(1, v))
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const pins = Array.from(root.querySelectorAll('[data-pin]'))

        // colours the words fade between (dark / light theme)
        const palette = () => document.documentElement.dataset.theme === 'light'
            ? { dim: [196, 191, 180], ink: [17, 15, 12], acc: [17, 15, 12] }
            : { dim: [78, 78, 74], ink: [255, 255, 255], acc: [233, 254, 73] }
        let pal = palette()

        // prepare line drawings: dash = full length, offset = length (hidden)
        pins.forEach((pin) => pin.querySelectorAll('.draw').forEach((el) => {
            if (el.dataset.fade !== undefined || !el.getTotalLength) { el.style.opacity = '0'; return }
            try {
                const len = el.getTotalLength()
                if (len > 0) { el.style.strokeDasharray = String(len); el.style.strokeDashoffset = String(len) } else el.style.opacity = '0'
            } catch { el.style.opacity = '0' }
        }))

        // one progress value (0..1) drives a pinned section: words, lines, bar
        const update = (pin, t) => {
            pin.querySelectorAll('p.crawl').forEach((p) => {
                const [a, b] = (p.dataset.range || '0,1').split(',').map(Number)
                const u0 = clamp((t - a) / (b - a))
                const ws = p.querySelectorAll('.w')
                const head = u0 * (ws.length + 2.2)
                ws.forEach((w, i) => {
                    const x = clamp((head - i) / 2.2)
                    const u = x * x * (3 - 2 * x)
                    const to = w.dataset.a ? pal.acc : pal.ink
                    const c = pal.dim.map((d, k) => Math.round(d + (to[k] - d) * u))
                    w.style.filter = `blur(${((1 - u) * 8).toFixed(2)}px)`
                    w.style.opacity = (0.22 + 0.78 * u).toFixed(3)
                    w.style.color = `rgb(${c[0]},${c[1]},${c[2]})`
                    if (w.dataset.a) w.style.setProperty('--mark', `rgba(233,254,73,${(u * 0.9).toFixed(3)})`)
                })
            })
            const draws = pin.querySelectorAll('.draw')
            const n = draws.length
            draws.forEach((el, r) => {
                const k = clamp((1.5 * t - 0.05 - (r / n) * 0.35) * 2.2)
                const len = parseFloat(el.style.strokeDasharray)
                if (len) el.style.strokeDashoffset = (len * (1 - k)).toFixed(1)
                else el.style.opacity = k.toFixed(2)
            })
            const fill = pin.querySelector('[data-pinfill]')
            if (fill) fill.style.width = `${(t * 100).toFixed(1)}%`
        }

        const progressOf = (pin) => {
            const r = pin.getBoundingClientRect()
            const span = r.height - window.innerHeight
            return span <= 0 ? (r.top < window.innerHeight * 0.5 ? 1 : 0) : clamp(-r.top / span)
        }

        // hero copy fades & lifts as you leave it
        const heroIn = root.querySelector('.wd-hero-in')
        const heroFade = (y) => {
            if (!heroIn) return
            heroIn.style.opacity = clamp(1 - y / (window.innerHeight * 0.85)).toFixed(3)
            heroIn.style.transform = `translateY(${(-0.12 * y).toFixed(1)}px)`
        }

        if (reduce) { pins.forEach((p) => update(p, 1)); return }
        pins.forEach((p) => update(p, progressOf(p)))
        heroFade(window.scrollY)

        // theme switch: recolour immediately
        const themeObs = new MutationObserver(() => { pal = palette(); pins.forEach((p) => update(p, progressOf(p))) })
        themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

        // ---- drive everything straight from the scroll position ----
        // (no async plugin needed: works the moment the page mounts, with or without Lenis)
        let frame = 0
        const render = () => {
            frame = 0
            const vh = window.innerHeight
            pins.forEach((pin) => {
                const r = pin.getBoundingClientRect()
                if (r.bottom < -vh * 0.25 || r.top > vh * 1.25) return // off screen: skip the work
                update(pin, progressOf(pin))
            })
            heroFade(window.scrollY)
        }
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(render) }
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)

        // smooth scroll with the reference's feel (1.1s, ease-out cubic)
        const lenis = new Lenis({ duration: 1.1, easing: (e) => 1 - Math.pow(1 - e, 3), autoRaf: true })
        window.__lenis = lenis
        lenis.on('scroll', onScroll)

        // in-page anchors glide with Lenis ("#" alone is the quote button, skip it)
        const onAnchor = (e) => {
            const a = e.target.closest && e.target.closest('a[href^="#"]')
            const href = a && a.getAttribute('href')
            if (!href || href.length < 2 || e.button !== 0 || e.metaKey || e.ctrlKey) return
            const el = document.querySelector(href)
            if (!el) return
            e.preventDefault()
            const y = el.getBoundingClientRect().top + window.scrollY
            lenis.scrollTo(y, { duration: Math.min(4, Math.max(1.2, Math.abs(y - window.scrollY) / 1200)), easing: (k) => -(Math.cos(Math.PI * k) - 1) / 2 })
        }
        root.addEventListener('click', onAnchor)

        return () => {
            if (frame) cancelAnimationFrame(frame)
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
            themeObs.disconnect()
            root.removeEventListener('click', onAnchor)
            if (window.__lenis === lenis) delete window.__lenis
            lenis.destroy()
        }
    }, [])

    return (
        <Layout headerStyle={2} footerStyle={3}>
            <div className="wd-lv" ref={rootRef}>
                <div className="wd-grain" aria-hidden="true" style={{ backgroundImage: GRAIN }} />

                {/* ================= Hero ================= */}
                <section className="wd-hero">
                    <div className="wd-hero__glow" aria-hidden="true" />
                    <div className="wd-hero-in">
                        <p className="wd-hero__meta"><span className="wd-dot" /> Aktivacity <span className="wd-sep">/</span> Karachi, PK</p>
                        <h1 className="wd-hero__title">
                            <span>Web Development in Karachi.</span>
                            <span className="wd-dim">Built to perform.</span>
                        </h1>
                        <p className="wd-hero__lede">We design and build websites, web apps and online stores for businesses across Pakistan. No templates. No black boxes. You own all of it.</p>
                        <div className="wd-hero__actions">
                            <a href="#" className="wd-btn" onClick={openQuote}>Book a free consultation</a>
                            <a href="#capabilities" className="wd-textlink">See what we build</a>
                        </div>
                    </div>
                    <div className="wd-hero__foot">
                        <span>Built in Karachi · Serving all of Pakistan</span>
                        <span className="wd-scroll"><span /> Scroll</span>
                    </div>
                </section>

                {/* ================= Tools ================= */}
                <section className="wd-tools" aria-label="Technologies we use">
                    <div className="wd-tools__track">
                        {[...TOOLS, ...TOOLS].map((name, i) => (
                            <img key={i} src={`/assets/img/web-app/${name}.png`} alt={i < TOOLS.length ? name.replace('-logo', '').replace('-', ' ') : ''} aria-hidden={i >= TOOLS.length} loading="lazy" />
                        ))}
                    </div>
                </section>

                {/* ================= 01 Approach (pinned crawl) ================= */}
                <section className="wd-pin wd-philosophy" data-pin>
                    <div className="wd-pin__sticky">
                        <div className="wd-philosophy__glow" aria-hidden="true" />
                        <p className="wd-eyebrow wd-philosophy__label">01 — Our approach</p>
                        <Crawl className="wd-philosophy__text" text={PHILOSOPHY} range="0.02,0.72" />
                        <div className="wd-pinbar"><span className="wd-pinbar__fill" data-pinfill /></div>
                    </div>
                </section>

                {/* ================= The problem ================= */}
                <section className="wd-problems">
                    <div className="wd-sec-head">
                        <h2>The problems we solve</h2>
                        <span className="wd-eyebrow">Why it matters</span>
                    </div>
                    <div className="wd-problems__grid">
                        {PROBLEMS.map((p) => (
                            <div className="wd-problem" key={p.title}>
                                <span className="wd-problem__stat">{p.stat}</span>
                                <h3>{p.title}</h3>
                                <p>{p.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ================= Capabilities (pinned stacking cards) ================= */}
                <div id="capabilities" className="wd-sec-head wd-sec-head--top">
                    <h2>What we build</h2>
                    <span className="wd-eyebrow">Capabilities</span>
                </div>
                {CAPABILITIES.map((c, i) => (
                    <section className="wd-pin wd-card" data-pin key={c.id} aria-labelledby={`cap-${c.id}`}>
                        <div className="wd-card__sticky">
                            <div>
                                <p className="wd-card__tag"><span className="wd-card__num">{pad(i + 2)}</span><span className="wd-eyebrow">Capability</span></p>
                                <h3 id={`cap-${c.id}`}>{c.title}</h3>
                                <Crawl className="wd-card__text" text={c.text} />
                                <a href="#" className="wd-card__link" onClick={openQuote}>Scope a build <span aria-hidden="true">→</span></a>
                            </div>
                            <Diagram type={c.diagram} />
                        </div>
                    </section>
                ))}
                <section className="wd-pin wd-card" data-pin aria-labelledby="cap-process">
                    <div className="wd-card__sticky">
                        <div>
                            <p className="wd-card__tag"><span className="wd-card__num">{pad(CAPABILITIES.length + 2)}</span><span className="wd-eyebrow">Process</span></p>
                            <h3 id="cap-process">From brief to launch.</h3>
                            <Crawl className="wd-card__text" text={PROCESS_TEXT} />
                            <a href="#" className="wd-card__link" onClick={openQuote}>Plan your project <span aria-hidden="true">→</span></a>
                        </div>
                        <Diagram type="process" />
                    </div>
                </section>

                {/* ================= Why us ================= */}
                <section className="wd-why">
                    <div className="wd-sec-head">
                        <h2>Why Aktivacity</h2>
                        <span className="wd-eyebrow">Our edge</span>
                    </div>
                    <div className="wd-why__grid">
                        {WHY.map((w, i) => (
                            <div className="wd-why__item" key={w.title}>
                                <span className="wd-mono-num">{pad(i + 1)}</span>
                                <h3>{w.title}</h3>
                                <p>{w.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ================= Work ================= */}
                <section className="wd-block" id="work">
                    <div className="wd-sec-head">
                        <h2>Real digital results</h2>
                        <span className="wd-eyebrow">Case studies</span>
                    </div>
                    <div className="wd-block__body"><ShowcaseSlider /></div>
                </section>

                {/* ================= Testimonials ================= */}
                <section className="wd-block">
                    <div className="wd-sec-head">
                        <h2>What our clients say</h2>
                        <span className="wd-eyebrow">★★★★★ Reviews</span>
                    </div>
                    <div className="wd-block__body"><WebDevelopmentTestimonialCarousel /></div>
                </section>

                {/* ================= FAQ ================= */}
                <section className="wd-faq">
                    <div className="wd-sec-head">
                        <h2>Web &amp; app development FAQs</h2>
                        <span className="wd-eyebrow">Questions</span>
                    </div>
                    <div className="wd-faq__list">
                        {FAQS.map((f, i) => {
                            const open = openFaq === i
                            return (
                                <div className={`wd-faq__item${open ? ' is-open' : ''}`} key={f.q}>
                                    <button type="button" className="wd-faq__q" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : i)}>
                                        <span className="wd-mono-num">{pad(i + 1)}</span>
                                        <span className="wd-faq__qt">{f.q}</span>
                                        <span className="wd-faq__icon" aria-hidden="true">+</span>
                                    </button>
                                    <div className="wd-faq__a"><div><p>{f.a}</p></div></div>
                                </div>
                            )
                        })}
                    </div>
                </section>
            </div>

            <style jsx global>{`
                html:has(.wd-lv) { scroll-behavior: auto; }
                .wd-lv {
                    --lv-bg: var(--surface);
                    --lv-acc: #e9fe49;
                    --lv-muted: color-mix(in srgb, var(--ink) 54%, transparent);
                    --lv-faint: color-mix(in srgb, var(--ink) 35%, transparent);
                    --lv-hair: color-mix(in srgb, var(--ink) 8%, transparent);
                    --lv-hair-strong: color-mix(in srgb, var(--ink) 14%, transparent);
                    --lv-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
                    --lv-shadow: 0 -50px 90px rgba(0, 0, 0, 0.75);
                    position: relative; background: var(--lv-bg); color: var(--ink); overflow-x: clip;
                    -webkit-font-smoothing: antialiased;
                }
                [data-theme="light"] .wd-lv { --lv-acc: #110f0c; --lv-shadow: 0 -40px 80px rgba(17, 15, 12, 0.10); }
                /* the theme styles EVERY span (16px, fixed colour, 0.4s transition). Undo that in this
                   page's own sections so title lines / crawl words inherit their size and animate per frame.
                   Kept before the class rules below so those still win. Sliders keep the theme default. */
                :is(.wd-hero, .wd-tools, .wd-pin, .wd-sec-head, .wd-problems, .wd-why, .wd-faq, .wd-cta) :where(span) { font-size: inherit; font-family: inherit; font-weight: inherit; line-height: inherit; letter-spacing: inherit; color: inherit; transition: none; }
                .wd-lv h1, .wd-lv h2, .wd-lv h3 { color: var(--ink) !important; text-transform: none !important; }
                .wd-lv a { text-decoration: none; }
                /* noise image is set inline (GRAIN): URLs with a double slash break styled-jsx parsing */
                .wd-grain { position: fixed; inset: 0; z-index: 60; pointer-events: none; opacity: 0.05; mix-blend-mode: overlay; }
                .wd-lv .w { display: inline-block; will-change: filter, opacity, color; }
                /* light theme: accent words get a lime marker that grows in with the word */
                [data-theme="light"] .wd-lv .w[data-a] { background: linear-gradient(transparent 62%, var(--mark, transparent) 62%); }
                .wd-eyebrow { font-family: var(--lv-mono); font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--lv-faint); }
                .wd-mono-num { font-family: var(--lv-mono); font-size: 12px; letter-spacing: 0.12em; color: var(--lv-acc); }
                [data-theme="light"] .wd-mono-num { color: var(--ink); }

                /* ---------- hero ---------- */
                .wd-hero { position: relative; isolation: isolate; min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: 120px 6vw 90px; }
                .wd-hero__glow { position: absolute; top: -20vh; left: -10vw; width: 90vw; height: 90vh; z-index: -1; pointer-events: none; background: radial-gradient(closest-side, rgba(233, 254, 73, 0.10), rgba(233, 254, 73, 0) 70%); }
                .wd-hero__meta { display: flex; align-items: center; gap: 12px; margin: 0 0 38px; font-family: var(--lv-mono); font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--lv-muted); }
                .wd-dot { width: 6px; height: 6px; border-radius: 50%; background: #e9fe49; display: inline-block; animation: wd-pulse 2s ease-in-out infinite; }
                [data-theme="light"] .wd-dot { background: #110f0c; }
                .wd-sep { color: var(--lv-faint); }
                .wd-hero__title { display: flex; flex-direction: column; gap: 0.06em; margin: 0; font-size: clamp(2.6rem, 7vw, 7.5rem) !important; font-weight: 500 !important; line-height: 1.02; letter-spacing: -0.04em; }
                .wd-hero__title span { display: block; white-space: nowrap; }
                .wd-hero__title .wd-dim { color: var(--lv-muted); }
                .wd-hero__lede { max-width: 46ch; margin: 40px 0 0; color: var(--lv-muted) !important; font-size: clamp(1rem, 1.25vw, 1.15rem); line-height: 1.55; }
                .wd-hero__actions { display: flex; align-items: center; flex-wrap: wrap; gap: 20px; margin-top: 44px; }
                .wd-btn { display: inline-flex; align-items: center; justify-content: center; min-width: 180px; height: 48px; padding: 0 28px; border-radius: 999px; background: #e9fe49; color: #070708 !important; font-size: 15px; font-weight: 500; letter-spacing: -0.01em; transition: background 0.2s cubic-bezier(.4, 0, .2, 1), transform 0.2s cubic-bezier(.4, 0, .2, 1); }
                .wd-btn:hover { background: #f1ff7a; transform: translateY(-1px); }
                .wd-textlink { color: var(--lv-acc) !important; font-size: 14px; padding-bottom: 3px; border-bottom: 1px solid var(--lv-hair-strong); transition: color 0.16s ease; }
                .wd-textlink:hover { color: var(--ink) !important; }
                .wd-hero__foot { position: absolute; left: 6vw; right: 6vw; bottom: 34px; display: flex; justify-content: space-between; align-items: flex-end; font-family: var(--lv-mono); font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--lv-faint); }
                .wd-scroll { display: flex; align-items: center; gap: 8px; flex-direction: row-reverse; }
                .wd-scroll span { width: 1px; height: 26px; display: inline-block; background: linear-gradient(var(--lv-faint), transparent); }
                @keyframes wd-hero-in { 0% { opacity: 0; filter: blur(8px); transform: translateY(28px); } to { opacity: 1; filter: blur(0); transform: none; } }
                .wd-hero-in > * { animation: wd-hero-in 1.05s cubic-bezier(.22, .61, .36, 1) both; }
                .wd-hero-in > :nth-child(1) { animation-delay: 80ms; }
                .wd-hero-in > :nth-child(2) { animation-delay: 0.2s; }
                .wd-hero-in > :nth-child(3) { animation-delay: 0.32s; }
                .wd-hero-in > :nth-child(4) { animation-delay: 0.44s; }
                @keyframes wd-pulse { 0%, 100% { opacity: 0.9; box-shadow: 0 0 0 0 rgba(233, 254, 73, 0.4); } 50% { opacity: 1; box-shadow: 0 0 0 6px rgba(233, 254, 73, 0); } }

                /* ---------- tools strip ---------- */
                .wd-tools { overflow: hidden; border-top: 1px solid var(--lv-hair); border-bottom: 1px solid var(--lv-hair); padding: 26px 0; -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
                .wd-tools__track { display: flex; align-items: center; gap: 72px; width: max-content; animation: wd-marquee 50s linear infinite; }
                .wd-tools__track img { height: 34px; width: auto; max-width: 120px; object-fit: contain; filter: grayscale(1); opacity: 0.55; transition: filter 0.3s ease, opacity 0.3s ease; }
                .wd-tools__track img:hover { filter: none; opacity: 1; }
                @keyframes wd-marquee { to { transform: translateX(-50%); } }

                /* ---------- pinned sections ---------- */
                /* the theme sets "section { overflow: hidden }", which turns each section into its own
                   scroll box and stops position: sticky from holding to the screen. Pins must stay visible. */
                .wd-lv .wd-pin { position: relative; overflow: visible; }
                .wd-pin__sticky { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: 0 6vw; overflow: hidden; }
                .wd-philosophy { height: 280vh; }
                .wd-philosophy__glow { position: absolute; right: -10vw; bottom: -40vh; width: 80vw; height: 90vh; pointer-events: none; background: radial-gradient(closest-side, rgba(233, 254, 73, 0.07), rgba(233, 254, 73, 0) 70%); }
                .wd-philosophy__label { margin-bottom: 44px; }
                .wd-philosophy__text { margin: 0; max-width: 100%; font-size: clamp(2rem, 4.6vw, 4.4rem); font-weight: 500; line-height: 1.12; letter-spacing: -0.03em; }
                .wd-pinbar { position: relative; width: min(420px, 60vw); height: 1px; margin-top: 56px; background: var(--lv-hair); }
                .wd-pinbar__fill { position: absolute; inset: 0 auto 0 0; width: 0%; background: var(--lv-acc); }

                /* ---------- section heads ---------- */
                .wd-sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; padding: 14vh 6vw 6vh; border-top: 1px solid var(--lv-hair); }
                .wd-sec-head h2 { margin: 0; font-size: clamp(1.9rem, 3.6vw, 3rem) !important; font-weight: 500 !important; line-height: 1.05; letter-spacing: -0.03em; }

                /* ---------- capability cards (stack over each other) ---------- */
                .wd-card { height: 240vh; }
                .wd-card__sticky { position: sticky; top: 0; height: 100vh; display: grid; grid-template-columns: 1.02fr 0.98fr; gap: 4vw; align-items: center; padding: 0 6vw; background: var(--lv-bg); border-top: 1px solid var(--lv-hair); box-shadow: var(--lv-shadow); }
                .wd-card__tag { display: flex; align-items: baseline; gap: 16px; margin: 0 0 26px; }
                .wd-card__num { font-family: var(--lv-mono); font-size: 12px; letter-spacing: 0.12em; color: var(--lv-acc); }
                .wd-card h3 { margin: 0 0 30px; font-size: clamp(1.8rem, 3.4vw, 3rem) !important; font-weight: 500 !important; line-height: 1.05; letter-spacing: -0.03em; }
                /* body copy: normal paragraph size & weight (only the heading above is medium) */
                .wd-card__text { margin: 0; max-width: 46ch; font-size: 1.125rem; font-weight: 400; line-height: 1.65; letter-spacing: 0; }
                .wd-card__link { display: inline-flex; align-items: center; gap: 10px; margin-top: 40px; font-family: var(--lv-mono); font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--lv-acc) !important; }
                .wd-card__link:hover { color: var(--ink) !important; }
                .wd-card__link span { font-size: 15px; transition: transform 0.2s ease; }
                .wd-card__link:hover span { transform: translateX(4px); }
                .wd-card__svg { width: 100%; max-height: 70vh; overflow: visible; }
                .wd-card__svg--wide { max-height: 74vh; }
                /* diagram strokes / fills / labels */
                .wd-lv .draw { will-change: stroke-dashoffset, opacity; stroke-width: 1; }
                .wd-lv .st-a { stroke: var(--lv-acc); }
                .wd-lv .st-1 { stroke: color-mix(in srgb, var(--ink) 40%, transparent); }
                .wd-lv .st-2 { stroke: color-mix(in srgb, var(--ink) 30%, transparent); }
                .wd-lv .st-3 { stroke: color-mix(in srgb, var(--ink) 18%, transparent); }
                .wd-lv .sw-2 { stroke-width: 2; }
                .wd-lv .fl-a { fill: var(--lv-acc); stroke: none; }
                .wd-lv .fl-2 { fill: color-mix(in srgb, var(--ink) 30%, transparent); stroke: none; }
                .wd-lv svg text { font-family: var(--lv-mono); font-size: 11px; letter-spacing: 1.5px; stroke: none; }
                .wd-lv .tx-a { fill: var(--lv-acc); }
                .wd-lv .tx-2 { fill: var(--lv-muted); }
                .wd-lv .tx-3 { fill: var(--lv-faint); }

                /* ---------- problems ---------- */
                .wd-problems__grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--lv-hair); margin: 0 6vw 10vh; }
                .wd-problem { padding: 32px 28px 36px 0; border-right: 1px solid var(--lv-hair); }
                .wd-problem + .wd-problem { padding-left: 28px; }
                .wd-problem:last-child { border-right: 0; }
                .wd-problem__stat { display: block; margin-bottom: 26px; font-size: clamp(2.4rem, 4vw, 3.6rem); font-weight: 500; line-height: 1; letter-spacing: -0.04em; color: var(--lv-acc); }
                .wd-problem h3 { margin: 0 0 10px; font-size: 17px !important; font-weight: 500 !important; line-height: 1.3; }
                .wd-problem p { margin: 0; color: var(--lv-muted) !important; font-size: 14px; line-height: 1.6; }

                /* ---------- why ---------- */
                .wd-why__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0 6vw 10vh; border-top: 1px solid var(--lv-hair); }
                .wd-why__item { padding: 34px 32px 40px 0; border-bottom: 1px solid var(--lv-hair); }
                .wd-why__item:not(:nth-child(3n)) { border-right: 1px solid var(--lv-hair); }
                .wd-why__item:not(:nth-child(3n + 1)) { padding-left: 32px; }
                .wd-why__item h3 { margin: 22px 0 10px; font-size: 19px !important; font-weight: 500 !important; line-height: 1.3; }
                .wd-why__item p { margin: 0; color: var(--lv-muted) !important; font-size: 15px; line-height: 1.6; max-width: 38ch; }

                /* ---------- work / testimonials wrappers ---------- */
                .wd-block__body { padding: 0 6vw 12vh; }

                /* ---------- faq ---------- */
                .wd-faq__list { margin: 0 6vw 12vh; border-top: 1px solid var(--lv-hair); }
                .wd-faq__item { border-bottom: 1px solid var(--lv-hair); }
                .wd-faq__q { all: unset; box-sizing: border-box; width: 100%; display: grid; grid-template-columns: 56px 1fr 32px; align-items: center; gap: 12px; padding: 24px 0; cursor: pointer; }
                .wd-faq__q:focus-visible { outline: 1px solid var(--lv-acc); outline-offset: 4px; }
                .wd-faq__qt { font-size: clamp(1rem, 1.4vw, 1.25rem); font-weight: 500; line-height: 1.35; color: var(--ink); transition: color 0.2s ease; }
                .wd-faq__q:hover .wd-faq__qt { color: var(--lv-acc); }
                .wd-faq__icon { justify-self: end; font-family: var(--lv-mono); font-size: 20px; color: var(--lv-muted); transition: transform 0.5s cubic-bezier(.19, 1, .22, 1), color 0.2s ease; }
                .wd-faq__item.is-open .wd-faq__icon { transform: rotate(45deg); color: var(--lv-acc); }
                .wd-faq__a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.6s cubic-bezier(.19, 1, .22, 1); }
                .wd-faq__item.is-open .wd-faq__a { grid-template-rows: 1fr; }
                .wd-faq__a > div { overflow: hidden; min-height: 0; }
                .wd-faq__a p { margin: 0; padding: 0 44px 28px 68px; max-width: 900px; color: var(--lv-muted) !important; font-size: 15px; line-height: 1.7; }

                /* ---------- final CTA ---------- */
                .wd-cta { position: relative; overflow: hidden; min-height: 92vh; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 0 6vw; border-top: 1px solid var(--lv-hair); }
                .wd-cta__glow { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(58% 46% at 50% 60%, rgba(233, 254, 73, 0.10), rgba(233, 254, 73, 0) 72%); }
                .wd-cta__label { margin-bottom: 46px; }
                .wd-cta__link { position: relative; display: flex; align-items: center; gap: 0.35em; font-family: var(--lv-mono); font-size: clamp(1.4rem, 5.2vw, 4.4rem); font-weight: 400; letter-spacing: -0.02em; color: var(--ink) !important; }
                .wd-cta__link:hover, .wd-cta__chevron { color: var(--lv-acc) !important; }
                .wd-cta__cursor { display: inline-block; width: 0.55em; height: 1.05em; transform: translateY(0.1em); background: var(--lv-acc); animation: wd-blink 1.05s step-end infinite; }
                @keyframes wd-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
                .wd-cta__note { position: relative; max-width: 44ch; margin: 44px 0 0; text-align: center; color: var(--lv-muted) !important; font-size: 14px; line-height: 1.6; }
                .wd-cta__mail { position: relative; margin-top: 18px; padding-bottom: 2px; font-family: var(--lv-mono); font-size: 14px; letter-spacing: 0.02em; color: var(--lv-acc) !important; border-bottom: 1px solid color-mix(in srgb, var(--lv-acc) 35%, transparent); }
                .wd-cta__mail:hover { color: var(--ink) !important; }

                /* ---------- responsive ---------- */
                @media (max-width: 1100px) {
                    .wd-problems__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                    .wd-problem:nth-child(2) { border-right: 0; }
                    .wd-problem:nth-child(3) { padding-left: 0; }
                    .wd-problem:nth-child(-n + 2) { border-bottom: 1px solid var(--lv-hair); }
                    .wd-why__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                    .wd-why__item, .wd-why__item:not(:nth-child(3n + 1)) { padding: 30px 24px 34px 0; border-right: 0 !important; }
                    .wd-why__item:nth-child(even) { padding-left: 24px; border-left: 1px solid var(--lv-hair); }
                }
                @media (max-width: 860px) {
                    .wd-card__sticky { grid-template-columns: 1fr; align-content: center; gap: 6vh; }
                    .wd-card__svg { order: 2; max-height: 38vh; }
                    .wd-card__svg--wide { max-height: 40vh; }
                    .wd-card { height: 200vh; }
                }
                @media (max-width: 640px) {
                    .wd-hero__title { font-size: clamp(2rem, 8.4vw, 2.9rem) !important; line-height: 1.12; }
                    .wd-hero__title span { white-space: normal; }
                    .wd-hero__foot { gap: 12px; font-size: 10px; }
                    .wd-sec-head { flex-direction: column; align-items: flex-start; gap: 20px; padding: 12vh 6vw 6vh; }
                    .wd-problems__grid, .wd-why__grid { grid-template-columns: 1fr; }
                    .wd-problem, .wd-problem + .wd-problem, .wd-why__item, .wd-why__item:nth-child(even) { padding: 26px 0; border-right: 0; border-left: 0 !important; border-bottom: 1px solid var(--lv-hair); }
                    .wd-faq__q { grid-template-columns: 40px 1fr 24px; }
                    .wd-faq__a p { padding: 0 8px 24px 52px; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .wd-hero-in > *, .wd-dot, .wd-cta__cursor, .wd-tools__track { animation: none; }
                }
            `}</style>
        </Layout>
    )
}
