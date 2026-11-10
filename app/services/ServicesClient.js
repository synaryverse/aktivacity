'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import CaseStudy1 from "@/components/sections/CaseStudy1"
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

        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight
            const currentScroll = window.scrollY
            setScrollProgress(currentScroll / totalScroll)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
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
            <div className="massive-service-container svc-bg overflow-hidden font-inter">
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
                .massive-service-container { background: var(--surface); color: var(--ink); overflow-x: hidden; }
                .svc-bg { background: var(--surface); }
                .massive-service-container .bg-dark-v1 { background: var(--surface-2) !important; }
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
                    background: radial-gradient(circle, rgba(233, 254, 73, 0.5), transparent 70%);
                    filter: blur(20px); opacity: 0.8; animation: pulse-glow 2s infinite; z-index: -1; pointer-events: none; border-radius: 100px;
                }
                @keyframes pulse-glow { 0% { transform: scale(0.8); opacity: 0.4; } 50% { transform: scale(1.2); opacity: 0.9; } 100% { transform: scale(0.8); opacity: 0.4; } }
            `}</style>
        </Layout>
    )
}

// Sub-components for sections
function ServiceHero({ data, scrollProgress }) {
    return (
        <section className="hero-v3-cinematic position-relative" style={{ paddingTop: '100px', paddingBottom: '30px' }}>
            <div className="massive-parallax-text" style={{ transform: `translateX(${scrollProgress * -30}%)` }}>
                {data?.parallaxText || "CAPABILITIES"}
            </div>
            <div className="container position-relative z-index-2">
                <div className="row align-items-center">
                    <div className="col-lg-7" data-aos="fade-right">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                            {data?.badgeText || "Built for Speed, Scale & Performance"}
                        </div>
                        <h2 className="stitle white-clr mb-4" style={{ fontWeight: 500, lineHeight: 1.15 }} dangerouslySetInnerHTML={{ __html: data?.heading || "High-Performance <br /> Digital Systems for Growth" }} />
                        <p className="white-clr opacity-50 fs-4 mb-15 tracking-tight" style={{ maxWidth: '650px' }}>
                            {data?.description || "Built to eliminate complexity, this system connects development, marketing, AI, and design into one streamlined workflow."}
                        </p>
                    </div>
                    <div className="col-lg-5" data-aos="fade-left" data-aos-delay="300">
                        <div className="hero-visual-wrap position-relative">
                            <img src={data?.image ? urlForImage(data.image).url() : "/assets/img/web-app/web-app-hero-image.png"} alt="Hero Visual" className="img-fluid floating-hero-img" style={{ filter: 'drop-shadow(0 0 30px rgba(233, 254, 73, 0.2))' }} />
                            <div className="hero-glow-back" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '120%', height: '120%', background: 'radial-gradient(circle, rgba(233, 254, 73, 0.05) 0%, transparent 70%)', zIndex: -1 }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

function ServiceList({ data, services }) {
    const list = data?.services || services || []
    return (
        <section className="svc-list-section" id="core-services">
            <div className="svc-list-inner">
                <div className="svc-list-head">
                    <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                        {data?.tagline || "WHAT WE DO"}
                    </div>
                    <h2 dangerouslySetInnerHTML={{ __html: twoTone(data?.heading || "Our Core Services") }} />
                    <p>{data?.description || "End-to-end development, marketing, AI and creative services — built to work together and scale your business."}</p>
                </div>
                <div className="svc-list-rows">
                    {list.map((item, idx) => {
                        const img = item.image ? (item.image.asset ? urlForImage(item.image).url() : item.image) : "/assets/img/service/default.jpg"
                        return (
                            <div key={idx} className="svc-row">
                                <div className="svc-num">{String(idx + 1).padStart(2, '0')}</div>
                                <div className="svc-body">
                                    <h3>{item.title}</h3>
                                    <p>{item.description || item.desc}</p>
                                    <div className="svc-tags">
                                        {(item.subCapabilities || []).map((sub, sIdx) =>
                                            validServiceLinks.has(sub.href) ? (
                                                <Link key={sIdx} href={sub.href} className="svc-tag">{sub.title}</Link>
                                            ) : (
                                                <span key={sIdx} className="svc-tag">{sub.title}</span>
                                            )
                                        )}
                                    </div>
                                </div>
                                <div className="svc-thumb">
                                    <img src={img} alt={item.title} />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <style jsx global>{`
                .svc-list-section { background: var(--surface); padding: 40px 0 60px; }
                .svc-list-inner { max-width: 1320px; margin: 0 auto; padding: 0 12px; }
                .svc-list-head { text-align: center; margin-bottom: 36px; }
                .svc-list-head h2 { color: var(--ink); font-size: 56px; font-weight: 500; line-height: 1.15; margin-bottom: 20px; }
                .svc-list-head p { color: color-mix(in srgb, var(--ink) 65%, transparent); font-size: 18px; line-height: 1.6; max-width: 760px; margin: 0 auto; }
                .svc-list-rows { border-top: 1px solid color-mix(in srgb, var(--ink) 12%, transparent); }
                .svc-row { display: grid; grid-template-columns: 260px 1fr 380px; gap: 0 40px; align-items: center; padding: 40px 0; border-bottom: 1px solid color-mix(in srgb, var(--ink) 12%, transparent); }
                .svc-num { color: var(--accent-text); font-size: 22px; font-weight: 500; align-self: start; padding-top: 6px; }
                .svc-body h3 { color: var(--ink); font-size: 32px; font-weight: 500; margin: 0 0 14px; }
                .svc-body p { color: color-mix(in srgb, var(--ink) 60%, transparent); font-size: 17px; line-height: 1.6; max-width: 560px; margin: 0 0 22px; }
                .svc-tags { display: flex; flex-wrap: wrap; gap: 10px; }
                .svc-tag { background: none; color: var(--accent-text); border: 0; font-size: 14px; padding: 8px 18px; border-radius: 100px; text-decoration: none; line-height: 1.2; }
                .svc-thumb { width: 380px; height: 220px; border-radius: 20px; overflow: hidden; background: var(--surface-2); border: 1px solid color-mix(in srgb, var(--ink) 8%, transparent); }
                .svc-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1); }
                .svc-row { position: relative; transition: background 0.5s ease, padding 0.5s ease; }
                .svc-row::after { content: ""; position: absolute; left: 0; bottom: -1px; height: 1px; width: 0; background: #e9fe49; transition: width 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
                .svc-row:hover::after { width: 100%; }
                .svc-row:hover .svc-thumb img { transform: scale(1.08); }
                .svc-num, .svc-body h3 { transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), color 0.4s ease; }
                .svc-row:hover .svc-num { transform: translateX(10px); }
                .svc-row:hover .svc-body h3 { color: var(--accent-text); transform: translateX(6px); }
                .svc-tag { transition: background 0.3s ease, color 0.3s ease, transform 0.3s ease; }
                .svc-tag:hover { background: #e9fe49; color: #000; transform: translateY(-2px); }
                .industry-slider { padding: 14px 0 !important; margin: -14px 0 !important; overflow: hidden; }
                .industry-card { transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s ease, background 0.4s ease; }
                .industry-card:hover { transform: translateY(-6px); border-color: rgba(233, 254, 73, 0.5) !important; background: rgba(233, 254, 73, 0.04) !important; }
                @media (max-width: 991px) {
                    .svc-list-head h2 { font-size: 38px; }
                    .svc-body h3 { font-size: 26px; }
                    .svc-row { grid-template-columns: 50px 1fr; }
                    .svc-thumb { grid-column: 1 / -1; width: 100%; height: 240px; margin-top: 20px; }
                }
                @media (max-width: 640px) {
                    .svc-row { grid-template-columns: 36px 1fr; }
                    .svc-thumb { grid-column: 1 / -1; width: 100%; height: 160px; margin-top: 12px; }
                    .svc-body p { max-width: none; }
                }
            `}</style>
        </section>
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

function StatsBox({ data, stats }) {
    const list = data?.stats || stats || []
    const bento = list.length === 4
    return (
        <section className="stats-modern">
            <div className="container">
                <div className={`stats-bento${bento ? ' is-bento' : ''}`}>
                    {list.map((s, i) => {
                        const val = String(s.val || s.value || '')
                        const pct = /%/.test(val) ? Math.min(100, parseInt(val, 10) || 0) : null
                        const cls = bento ? (i === 0 ? ' sb-feature' : i === 3 ? ' sb-wide' : '') : ''
                        return (
                            <div key={i} className={`stat-cell${cls}`}>
                                <div className="sb-rings" aria-hidden="true" />
                                <div className="stat-top">
                                    <span className="stat-ico-wrap"><i className={`fas ${s.icon} stat-ico`}></i></span>
                                    <span className="stat-index">{String(i + 1).padStart(2, '0')}</span>
                                </div>
                                <div className="stat-bottom">
                                    <h2 className="stat-val">{val}</h2>
                                    <p className="stat-label">{s.label}</p>
                                    {pct !== null && (
                                        <div className="sb-track" aria-hidden="true"><span className="sb-fill" style={{ '--p': `${pct}%` }} /></div>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <style jsx global>{`
                .stats-modern { background: var(--surface); padding: 36px 0 90px; }
                .stats-bento { --hair: rgba(255, 255, 255, 0.12); --cell: #0b0b0b; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
                [data-theme="light"] .stats-bento { --hair: rgba(17, 15, 12, 0.12); --cell: #fbfaf6; }
                .stats-bento.is-bento .sb-feature { grid-column: 1 / 3; grid-row: 1 / 3; }
                .stats-bento.is-bento .sb-wide { grid-column: 3 / 5; }
                .stat-cell { position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; gap: 28px; min-height: 230px; padding: 30px 32px; border-radius: 28px; background: var(--cell); border: 1px solid var(--hair); transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease; }
                .stat-cell:hover { transform: translateY(-5px); border-color: color-mix(in srgb, var(--accent-strong) 70%, transparent); }
                .stat-top { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: center; }
                .stat-ico-wrap { width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; border: 1px solid color-mix(in srgb, var(--accent-strong) 45%, transparent); background: color-mix(in srgb, var(--accent-strong) 12%, transparent); }
                .stat-ico { font-size: 22px; color: var(--accent-strong); }
                .stat-index { font-size: 13px; font-weight: 600; letter-spacing: 0.14em; color: var(--ink-muted); }
                .stat-bottom { position: relative; z-index: 1; }
                .stat-val { color: var(--ink); font-size: 68px; font-weight: 500; line-height: 1; margin: 0 0 12px; letter-spacing: -0.02em; }
                .stat-label { color: var(--ink-muted); font-size: 13px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; margin: 0; }
                /* featured (lime) card */
                .sb-feature { background: #e9fe49; border-color: #e9fe49; min-height: 476px; padding: 38px 40px; }
                .sb-feature .stat-val { font-size: clamp(96px, 11vw, 168px); color: #0a0a0a; margin-bottom: 18px; }
                .sb-feature .stat-label, .sb-feature .stat-index { color: rgba(10, 10, 10, 0.72); }
                .sb-feature .stat-ico-wrap { background: #0a0a0a; border-color: #0a0a0a; width: 60px; height: 60px; border-radius: 18px; }
                .sb-feature .stat-ico { color: #e9fe49; font-size: 26px; }
                .sb-feature:hover { border-color: #0a0a0a; }
                .sb-rings { position: absolute; right: -90px; bottom: -90px; width: 380px; height: 380px; border-radius: 50%; pointer-events: none; display: none; }
                .sb-feature .sb-rings { display: block; background: repeating-radial-gradient(circle, transparent 0 28px, rgba(10, 10, 10, 0.09) 28px 29px); }
                /* wide card with progress */
                .sb-track { margin-top: 18px; height: 6px; border-radius: 6px; background: color-mix(in srgb, var(--ink) 12%, transparent); overflow: hidden; }
                .sb-fill { display: block; height: 100%; width: var(--p); border-radius: 6px; background: var(--accent-strong); transform-origin: left; animation: sb-grow 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both; }
                @keyframes sb-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
                @media (max-width: 991px) {
                    .stats-bento, .stats-bento.is-bento { grid-template-columns: repeat(2, 1fr); }
                    .stats-bento.is-bento .sb-feature { grid-column: 1 / 3; grid-row: auto; min-height: 340px; }
                    .stats-bento.is-bento .sb-wide { grid-column: 1 / 3; }
                }
                @media (max-width: 575px) {
                    .stats-bento, .stats-bento.is-bento { grid-template-columns: 1fr; }
                    .stats-bento.is-bento .sb-feature, .stats-bento.is-bento .sb-wide { grid-column: 1; }
                    .stat-val { font-size: 52px; }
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
