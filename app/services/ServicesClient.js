'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState, useEffect, useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import CaseStudy1 from "@/components/sections/CaseStudy1"
import Service1 from "@/components/sections/Service1"
import ScrollCrawl from "@/components/elements/ScrollCrawl"
import Testimonial1 from "@/components/sections/Testimonial1"
import Faq1 from "@/components/sections/Faq1"
import ContactCTA from "@/components/sections/ContactCTA"
import { urlForImage } from "@/sanity/lib/image"
import ServicesMotion from "@/components/elements/ServicesMotion"

const validServiceLinks = new Set([
    "/services/web-development-services",
    "/services/software-development",
    "/services/digital-marketing-services",
    "/services/seo-services",
    "/services/ai-strategy-marketing",
    "/services/ai-automation-services",
    "/services/ai-film-making-video-production",
    "/services/graphic-design-branding",
    "/services/ui-ux-design"
])


// Two-tone headings: wrap the last words in a coloured span unless the heading already has markup
function twoTone(html, count) {
    if (!html || /theme-clr|<span/i.test(html)) return html
    const words = html.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length
    const n = count || (words >= 4 ? 2 : 1)
    const re = new RegExp('((?:\\S+\\s+){' + (n - 1) + '}\\S+)\\s*$')
    return html.replace(re, '<span class="theme-clr">$1</span>')
}

export default function ServicesClient({ pageData, fallbackServices, fallbackStats, fallbackIndustries, fallbackStack }) {
    const [scrollProgress, setScrollProgress] = useState(0)
    const pageBuilder = pageData?.pageBuilder || []

    useEffect(() => {
        AOS.init({ duration: 1200, once: false, easing: 'ease-out-back' })

        // one state update per frame (not per scroll event) so pinned animations stay smooth
        let raf = 0
        const handleScroll = () => {
            if (raf) return
            raf = requestAnimationFrame(() => {
                raf = 0
                const totalScroll = document.documentElement.scrollHeight - window.innerHeight
                setScrollProgress(totalScroll > 0 ? window.scrollY / totalScroll : 0)
            })
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => { window.removeEventListener('scroll', handleScroll); if (raf) cancelAnimationFrame(raf) }
    }, [])

    const renderBlocks = () => {
        return pageBuilder.map((block, index) => {
            switch (block._type) {
                case 'serviceHeroBlock':
                    return <ServiceHero key={index} data={block} scrollProgress={scrollProgress} />
                case 'serviceListBlock':
                    return <ServiceList key={index} data={block} />
                case 'resultsBridgeBlock':
                    return <ResultsBridge key={index} data={block} scrollProgress={scrollProgress} />
                case 'statsBlock':
                    return <StatsBox key={index} data={block} />
                case 'industryListBlock':
                    return <IndustrySpecialization key={index} data={block} />
                case 'stepsBlock':
                    return <HowWeWork key={index} data={block} />
                case 'caseStudyBlock':
                    return <CaseStudy1 key={index} />
                case 'testimonialBlock':
                    return <Testimonial1 key={index} />
                case 'faqBlock':
                    return <Faq1 key={index} data={block} />
                case 'contactCtaBlock':
                    return <ContactCTA key={index} data={block} />
                default:
                    return null
            }
        })
    }

    return (
        <Layout 
            headerStyle={2} 
            footerStyle={3} 
            breadcrumbHero={{ handImage: "/assets/img/service/hero-hand.png" }}
            footerCta={{ heading: "Your Next High-Performance Asset Starts Here.", buttonText: "Connect to Lab" }}
            breadcrumbTitle={twoTone(pageData?.breadcrumb?.title, 3) || 'AI & Digital Services <br/> For <span class="theme-clr">Growth & Scale</span>'}
            breadcrumbLabel={pageData?.breadcrumb?.label || "SERVICES"} breadcrumbFullScreen 
            breadcrumbSubTitle={pageData?.breadcrumb?.subtitle || "AI, SEO, and digital insights to help businesses grow smarter."}
        >
            <div className="massive-service-container svc-bg font-inter">
                <ServicesMotion />
                {pageBuilder.length > 0 ? (
                    renderBlocks()
                ) : (
                    // Fallback to original hardcoded content
                    <>
                        <ServiceHero scrollProgress={scrollProgress} />
                        <ServiceList services={fallbackServices} />
                        <ResultsBridge scrollProgress={scrollProgress} />
                        <StatsBox stats={fallbackStats} />
                        <IndustrySpecialization industries={fallbackIndustries} />
                        <HowWeWork />
                        <CaseStudy1 />
                        <Testimonial1 />
                        <Faq1 />
                    </>
                )}
            </div>
            {/* Inline Styles from original page.js */}
            <style jsx global>{`
                .massive-service-container { background: var(--surface); color: var(--ink); overflow-x: clip; }
                .svc-bg { background: var(--surface); }
                .massive-service-container .bg-dark-v1 { background: var(--surface) !important; }
                .massive-service-container .theme-clr { color: var(--accent-text) !important; }
                .massive-service-container .bg-theme { background: #e9fe49 !important; }
                .massive-service-container .border-theme { border-color: #e9fe49 !important; }
                .massive-service-container .fw-black { font-weight: 950; }
                .massive-service-container .tracking-metric { letter-spacing: 0.15em; }
                .massive-service-container .tracking-widest { letter-spacing: 0.4em; }
                .massive-service-container .leading-tight { line-height: 1.1; }
                .massive-service-container .leading-none { line-height: 1; }
                .massive-service-container .leading-relaxed { line-height: 1.6; }
                .massive-service-container .z-index-2 { z-index: 2; position: relative; }
                .massive-service-container .tiny { font-size: 10px; }
                
                .massive-service-container .massive-parallax-text {
                    position: absolute;
                    top: 50%; left: 0;
                    font-size: 35vw;
                    font-weight: 950;
                    color: color-mix(in srgb, var(--ink) 1%, transparent);
                    -webkit-text-stroke: 1px rgba(233, 254, 73, 0.03);
                    white-space: nowrap;
                    pointer-events: none;
                    z-index: 1;
                }
                .massive-service-container .hero-visual-wrap .floating-hero-img {
                    animation: floatHero 6s ease-in-out infinite;
                }
                @keyframes floatHero {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
                .massive-service-container .case-study-vsesion01 { background: var(--surface) !important; }
                .massive-service-container .faq-section .stitle span,
                .massive-service-container .faq-section .faq-item * { font-style: normal !important; }
                /* Case study + FAQ typography (match Testimonial section) */
                .massive-service-container .case-study-vsesion01 .stitle,
                .massive-service-container .case-study-vsesion01 .stitle span,
                .massive-service-container .faq-section .stitle,
                .massive-service-container .faq-section .stitle span { font-weight: 500 !important; }
                .massive-service-container .case-study-vsesion01 .section-title > p { font-size: 16px !important; line-height: 1.6; max-width: 640px !important; opacity: 1 !important; color: color-mix(in srgb, var(--ink) 65%, transparent) !important; font-weight: 400; }
                .massive-service-container .case-study-vsesion01 h3,
                .massive-service-container .case-study-vsesion01 h4,
                .massive-service-container .case-study-vsesion01 h5 { font-weight: 500 !important; }
                .massive-service-container .faq-section .faq-header h4 { font-size: 18px !important; font-weight: 500 !important; }
                .massive-service-container .faq-section .faq-item p { font-size: 15px; font-weight: 400; }
                .massive-service-container .marquee-wrap { animation: marquee 30s linear infinite; white-space: nowrap; }
                @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
                .massive-service-container .btn-glow-pulse {
                    position: absolute; inset: -10px;
                    display: none;
                    filter: blur(20px); opacity: 0.8; animation: pulse-glow 2s infinite; z-index: -1; pointer-events: none; border-radius: 100px;
                }
                @keyframes pulse-glow { 0% { transform: scale(0.8); opacity: 0.4; } 50% { transform: scale(1.2); opacity: 0.9; } 100% { transform: scale(0.8); opacity: 0.4; } }
            `}</style>
        </Layout>
    )
}

// Sub-components for sections
// Words to highlight when the statement comes from Sanity
const HERO_ACCENTS = /^(growth|development,?|marketing,?|AI,?|design|streamlined|workflow\.?)$/i
const stripTags = (html = '') => html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

/* Text-only hero: pinned statement whose words sharpen as you scroll
   (same effect as "01 — Our approach" on the Web Development page). */
function ServiceHero({ data }) {
    const heading = stripTags(data?.heading || 'High-Performance Digital Systems for Growth')
    const description = data?.description || 'Built to eliminate complexity, this system connects development, marketing, AI, and design into one streamlined workflow.'
    const accent = (str) => str.split(' ').map((w) => (HERO_ACCENTS.test(w) ? `**${w}**` : w)).join(' ')
    const text = `${accent(heading)}. ${accent(description)}`
    return (
        <ScrollCrawl
            as="h2"
            label={`Services — ${data?.badgeText || 'Built for Speed, Scale & Performance'}`}
            text={text}
            reveal={0}
            height="240vh"
        />
    )
}

/* Same accordion service list as the homepage */
function ServiceList({ data, services }) {
    const list = data?.services || services || []
    return (
        <div id="core-services">
            <Service1 data={{ servicesList: list.length ? list : undefined, description: data?.description }} />
            <style jsx global>{`
                .industry-slider { padding: 14px 0 !important; margin: -14px 0 !important; overflow: hidden; }
                .industry-card { transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s ease, background 0.4s ease; }
                .industry-card:hover { transform: translateY(-6px); border-color: rgba(233, 254, 73, 0.5) !important; background: rgba(233, 254, 73, 0.04) !important; }
            `}</style>
        </div>
    )
}

function ResultsBridge({ data, scrollProgress }) {
    return (
        <section className="results-bridge position-relative overflow-hidden" style={{ paddingTop: '60px', paddingBottom: '0px' }}>
            <div className="massive-parallax-text" style={{ transform: `translateX(${(scrollProgress - 0.3) * -40}%)`, top: '50%', fontSize: '25vw', opacity: 0.02 }}>
                {data?.parallaxText || "RESULTS"}
            </div>
            <div className="container position-relative z-index-2">
                <div className="section-title text-center">
                    <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                        {data?.tagline || "RESULTS"}
                    </div>
                    <h2 className="stitle mb-4 white-clr" style={{ fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: twoTone(data?.heading || "Built for Measurable Results") }} />
                    <p className="mx-auto mb-0" style={{ maxWidth: '640px', color: 'color-mix(in srgb, var(--ink) 65%, transparent)', fontSize: '16px', lineHeight: 1.6 }}>{data?.description || "Real outcomes across development, marketing, and AI-focused on performance."}</p>
                </div>
            </div>
        </section>
    )
}

// Splits "95%+" into { prefix: "", num: 95, suffix: "%+" } so the number can count up
function splitStat(raw) {
    const m = String(raw || '').match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)
    return m ? { prefix: m[1], num: parseFloat(m[2]), suffix: m[3] } : null
}

function CountUp({ value }) {
    const parts = splitStat(value)
    const ref = useRef(null)
    const [n, setN] = useState(parts ? parts.num : 0)

    useEffect(() => {
        if (!parts || !ref.current) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        setN(0)
        let raf = 0
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return
            io.disconnect()
            const start = performance.now()
            const dur = 1600
            const tick = (t) => {
                const k = Math.min(1, (t - start) / dur)
                setN(Math.round(parts.num * (1 - Math.pow(1 - k, 3))))
                if (k < 1) raf = requestAnimationFrame(tick)
            }
            raf = requestAnimationFrame(tick)
        }, { threshold: 0.4 })
        io.observe(ref.current)
        return () => { io.disconnect(); cancelAnimationFrame(raf) }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value])

    if (!parts) return <span ref={ref}>{value}</span>
    return (
        <span ref={ref}>
            {parts.prefix}{n}<span className="stx-suffix">{parts.suffix}</span>
        </span>
    )
}

function StatsBox({ data, stats }) {
    const list = data?.stats || stats || []
    return (
        <section className="stats-modern">
            <div className="container">
                <div className="stx-panel" data-aos="fade-up" data-aos-duration={1200}>
                    {list.map((s, i) => {
                        const val = String(s.val || s.value || '')
                        const pct = /%/.test(val) ? Math.min(100, parseInt(val, 10) || 0) : null
                        return (
                            <div key={i} className="stx-cell">
                                <span className="stx-ico"><i className={`fas ${s.icon}`} /></span>
                                <h3 className="stx-val"><CountUp value={val} /></h3>
                                <p className="stx-label">{s.label}</p>
                                {pct !== null && (
                                    <div className="stx-track" aria-hidden="true"><span style={{ '--p': `${pct}%` }} /></div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
            <style jsx global>{`
                .stats-modern { background: var(--surface); padding: 40px 0 90px; }
                /* four separate soft cards (same style as the About page cards) */
                .stx-panel {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 20px;
                }
                .stx-cell {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    padding: 30px 30px 32px;
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 24px;
                    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s ease;
                }
                .stx-cell:hover { transform: translateY(-6px); border-color: rgba(233, 254, 73, 0.45); }
                .stx-ico {
                    width: 46px; height: 46px;
                    border-radius: 50%;
                    display: grid; place-items: center;
                    background: rgba(233, 254, 73, 0.12);
                    color: #e9fe49;
                    font-size: 18px;
                    margin-bottom: 28px;
                    transition: background 0.3s ease, color 0.3s ease, transform 0.4s ease;
                }
                .stx-cell:hover .stx-ico { background: #e9fe49; color: #000; transform: rotate(-8deg); }
                .stx-val {
                    color: var(--ink) !important;
                    font-size: clamp(44px, 4vw, 60px) !important;
                    font-weight: 500 !important;
                    line-height: 1 !important;
                    letter-spacing: -0.03em;
                    margin: 0 0 12px;
                    font-variant-numeric: tabular-nums;
                }
                /* the theme gives every <span> 16px: the counting number must keep the heading size */
                .stx-val span { font: inherit !important; letter-spacing: inherit; color: inherit; }
                .stx-val .stx-suffix { color: #e9fe49; }
                .stx-label {
                    color: var(--ink-muted);
                    font-size: 13px;
                    font-weight: 600;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    line-height: 1.5;
                    margin: 0;
                }
                .stx-track {
                    margin-top: auto;
                    padding-top: 18px;
                }
                .stx-track::before {
                    content: "";
                    display: block;
                    height: 4px;
                    border-radius: 4px;
                    background: color-mix(in srgb, var(--ink) 10%, transparent);
                }
                .stx-track span {
                    display: block; height: 4px; width: var(--p);
                    margin-top: -4px;
                    border-radius: 4px;
                    background: #e9fe49;
                    transform-origin: left;
                    animation: stx-grow 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both;
                }
                @keyframes stx-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

                [data-theme="light"] .stx-ico { background: #110f0c; color: #e9fe49; }
                [data-theme="light"] .stx-val .stx-suffix { color: var(--ink); }
                [data-theme="light"] .stx-cell:hover { border-color: #110f0c; }
                [data-theme="light"] .stx-track span { background: #110f0c; }

                @media (max-width: 991px) {
                    .stx-panel { grid-template-columns: repeat(2, 1fr); gap: 16px; }
                }
                @media (max-width: 575px) {
                    .stats-modern { padding: 24px 0 64px; }
                    .stx-panel { grid-template-columns: 1fr; gap: 12px; }
                    .stx-cell { padding: 22px; display: grid; grid-template-columns: auto 1fr; column-gap: 18px; align-items: center; }
                    .stx-ico { grid-row: 1 / 3; margin: 0; }
                    .stx-val { font-size: 40px !important; margin-bottom: 6px; }
                    .stx-track { grid-column: 1 / -1; }
                }
            `}</style>
        </section>
    )
}

function LogoMarquee({ data, stack }) {
    const list = data?.logos || stack || []
    return (
        <section className="global-scale-marquee py-10 bg-dark-v1">
            <div className="marquee-wrap d-flex align-items-center gap-10">
                {Array(6).fill(list).flat().map((item, i) => (
                    <div key={i} className="marquee-item d-flex align-items-center gap-6" style={{ padding: '0 30px' }}>
                        <img src={item.image ? (item.image.asset ? urlForImage(item.image).url() : item.logo) : (item.image || item.logo)} alt={item.name} style={{ height: '50px', objectFit: 'contain' }} />
                        <span className="dot theme-clr"></span>
                    </div>
                ))}
            </div>
        </section>
    )
}

function IndustrySpecialization({ data, industries }) {
    const list = data?.industries || industries || []
    return (
        <section className="industry-deep py-20">
            <div className="container">
                <div className="row g-5 align-items-center">
                    <div className="col-lg-5">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                            {data?.tagline || "INDUSTRIES"}
                        </div>
                        <h2 className="stitle white-clr mb-4" style={{ fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: twoTone(data?.heading || "Services Built for <br /> High-Growth Industries") }} />
                        <p className="mb-0" style={{ maxWidth: '520px', color: 'color-mix(in srgb, var(--ink) 65%, transparent)', fontSize: '16px', lineHeight: 1.6 }}>{data?.description || "Every industry has different challenges. Our services are adapted to match your business model."}</p>
                    </div>
                    <div className="col-lg-7" style={{ minWidth: 0 }}>
                        <Swiper
                            modules={[Navigation]}
                            spaceBetween={20}
                            slidesPerView={1}
                                                        speed={1000}
                            navigation={{ prevEl: '.ind-prev', nextEl: '.ind-next' }}
                            breakpoints={{ 576: { slidesPerView: 2 } }}
                            className="industry-slider"
                        >
                            {list.map((ind, i) => (
                                <SwiperSlide key={i} style={{ height: 'auto' }}>
                                    <div className="industry-card px-6 py-8 rounded-4 border border-white border-opacity-10 transition-all h-100" style={{ background: 'color-mix(in srgb, var(--ink) 2%, transparent)', padding: '40px 32px' }}>
                                        <span className="ind-ico"><i className={`fas ${ind.icon} theme-clr`}></i></span>
                                        <h3 className="white-clr mb-2 fw-semibold" style={{ fontSize: '24px' }}>{ind.name}</h3>
                                        <p className="mb-0" style={{ color: 'color-mix(in srgb, var(--ink) 55%, transparent)', fontSize: '16px', lineHeight: 1.6 }}>{ind.desc || ind.description}</p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <div className="ind-nav">
                            <button type="button" className="ind-prev ind-btn" aria-label="Previous"><i className="fas fa-arrow-left" /></button>
                            <button type="button" className="ind-next ind-btn" aria-label="Next"><i className="fas fa-arrow-right" /></button>
                        </div>
                        <style jsx global>{`
                            .ind-nav { display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; }
                            .ind-btn { width: 50px; height: 50px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: transparent; color: var(--ink); border: 1px solid color-mix(in srgb, var(--ink) 25%, transparent); transition: all .3s ease; cursor: pointer; }
                            .ind-btn:hover { background: #e9fe49; border-color: #e9fe49; color: #000; }
                            .ind-btn.swiper-button-disabled { opacity: 0.35; pointer-events: none; }
                        `}</style>
                    </div>
                </div>
            </div>
        </section>
    )
}

function HowWeWork({ data }) {
    const list = data?.steps || [
        { stepNumber: "01. Discover & Analyze", title: "Understand your goals, users, and business challenges." },
        { stepNumber: "02. Plan & Strategize", title: "Define strategy, roadmap, and execution priorities." },
        { stepNumber: "03. Build & Execute", title: "Design, develop, and launch with cross-functional execution." },
        { stepNumber: "04. Optimize & Scale", title: "Improve performance through data, iteration, and automation." }
    ]
    return (
        <section className="protocol-path bg-dark-v1 py-20">
            <div className="container">
                <div className="section-title text-center mb-5">
                    <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                        {data?.tagline || "OUR PROCESS"}
                    </div>
                    <h2 className="stitle mb-4 white-clr" style={{ fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: twoTone(data?.heading || "How We Work") }} />
                    <p className="mx-auto mb-0" style={{ maxWidth: '640px', color: 'color-mix(in srgb, var(--ink) 65%, transparent)', fontSize: '16px', lineHeight: 1.6 }}>{data?.description || "A simple, transparent process that takes you from idea to measurable results."}</p>
                </div>
                <div className="row g-0 mt-10">
                    {list.map((p, i) => (
                        <div key={i} className="col-lg-3 col-md-6">
                            <div className="path-node border-end border-secondary border-opacity-10 h-100 text-center hover-bg-theme-opacity" style={{ transition: '0.5s', padding: '40px 24px' }}>
                                <h4 className="how-step-title white-clr mb-3" style={{ fontSize: '24px', lineHeight: 1.3 }}>{p.stepNumber}</h4>
                                <p className="white-clr opacity-50 small mb-0">{p.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style jsx global>{`
                @media (min-width: 1200px) { .how-step-title { white-space: nowrap; } }
            `}</style>
        </section>
    )
}

function FinalCTA({ scrollProgress }) {
    return (
        <section className="final-protocol-cta d-flex align-items-center position-relative svc-bg" style={{ paddingTop: '100px', paddingBottom: '120px' }}>
            <div className="container position-relative z-index-2 text-center">
                <h2 className="display-1 white-clr fw-black mb-15 mt-2">Your Next High-Performance <br /> Asset Starts Here.</h2>
                <div className="d-flex justify-content-center">
                    <Link href="/contact" className="cinematic-cta-btn" style={{ border: "2px solid white", borderRadius: "100px", padding: "10px 10px", width: "250px", textDecoration: 'none', position: 'relative' }}>
                        <span className="white-clr fw-bold">CONNECT TO LAB</span>
                        <div className="btn-glow-pulse"></div>
                    </Link>
                </div>
            </div>
        </section>
    )
}
