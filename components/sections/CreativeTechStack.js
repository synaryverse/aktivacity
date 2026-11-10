'use client'
import { useState } from 'react';
import Link from 'next/link';

// Isometric "stack" illustration: one glass layer per service, top layer = first item.
// The layer for the hovered/open accordion item lifts and lights up.
const LAYER_LABELS = ['Development', 'Marketing', 'Design', 'AI']
const LAYER_GAP = 52

// Flat icons (drawn in a -20..20 box) projected onto each layer's top face
const LayerIcon = ({ i }) => {
    if (i === 0) return (<g><polyline points="-8,-8 -15,0 -8,8" /><polyline points="8,-8 15,0 8,8" /><line x1="3" y1="-11" x2="-3" y2="11" /></g>)
    if (i === 1) return (<g><line x1="-14" y1="12" x2="-14" y2="4" /><line x1="-5" y1="12" x2="-5" y2="-2" /><line x1="4" y1="12" x2="4" y2="-8" /><line x1="13" y1="12" x2="13" y2="-14" /></g>)
    if (i === 2) return (<g><circle cx="-5" cy="-4" r="9" /><rect x="0" y="0" width="13" height="13" rx="2" /></g>)
    return (<g><rect x="-10" y="-10" width="20" height="20" rx="4" /><circle cx="0" cy="0" r="4" /><line x1="-5" y1="-10" x2="-5" y2="-15" /><line x1="5" y1="-10" x2="5" y2="-15" /><line x1="-5" y1="10" x2="-5" y2="15" /><line x1="5" y1="10" x2="5" y2="15" /><line x1="-10" y1="0" x2="-15" y2="0" /><line x1="10" y1="0" x2="15" y2="0" /></g>)
}

function StackIllustration({ highlight }) {
    const base = 250
    return (
        <svg className="cts-stack" viewBox="0 0 420 330" role="img" aria-label="Aktivacity tech stack: development, marketing, design and AI layers">
            {/* draw bottom layer first so upper layers sit on top */}
            {[3, 2, 1, 0].map((i) => {
                const y = base - (3 - i) * LAYER_GAP
                const on = highlight === i
                return (
                    <g key={i} className={`cts-layer${on ? ' is-on' : ''}`} style={{ '--d': `${i * 0.35}s` }}>
                      <g className="cts-lift">
                        <polygon className="cts-side" points={`100,${y} 200,${y + 45} 200,${y + 57} 100,${y + 12}`} />
                        <polygon className="cts-side cts-side-r" points={`200,${y + 45} 300,${y} 300,${y + 12} 200,${y + 57}`} />
                        <polygon className="cts-top" points={`200,${y - 45} 300,${y} 200,${y + 45} 100,${y}`} />
                        <g className="cts-icon" transform={`matrix(1.05,0.47,-1.05,0.47,200,${y})`}>
                            <LayerIcon i={i} />
                        </g>
                        <line className="cts-link" x1="300" y1={y + 6} x2="336" y2={y + 6} />
                        <circle className="cts-node" cx="340" cy={y + 6} r="3.5" />
                        <text className="cts-label" x="350" y={y + 10}>{LAYER_LABELS[i]}</text>
                      </g>
                    </g>
                )
            })}
        </svg>
    )
}

export default function CreativeTechStack() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const hoverImagePosition = { top: '-90px', left: '60%' };

    const toggleAccordion = (index) => {
        setActiveIndex(index === activeIndex ? -1 : index);
    };

    const techStack = [
        {
            title: "Development",
            content: "Scalable platforms and custom solutions built for performance and automation.",
            img: "/assets/img/element/development.jpg",
            subServices: [
                { title: "Web Development Services", href: "/services/web-development-services" },
                { title: "Software Development", href: "/services/software-development" }
            ]
        },
        {
            title: "Digital Marketing",
            content: "SEO, PPC, and growth strategies focused on visibility, leads, and revenue.",
            img: "/assets/img/element/digital.webp",
            subServices: [
                { title: "Digital Marketing Services", href: "/services/digital-marketing-services" },
                { title: "SEO Services", href: "/services/seo-services" }
            ]
        },
        {
            title: "Design & Branding",
            content: "User-focused design and brand systems that improve experience and conversion.",
            img: "/assets/img/element/branding.jpg",
            subServices: [
                { title: "Graphic Design & Branding", href: "/services/graphic-design-branding" },
                { title: "UI/UX Design", href: "/services/ui-ux-design" }
            ]
        },
        {
            title: "AI Services",
            content: "AI-powered content, video production, and consulting to enhance creativity and efficiency.",
            img: "/assets/img/element/video.jpg",
            subServices: [
                { title: "Ai Strategy & Marketing", href: "/services/ai-strategy-marketing" },
                { title: "AI Automation", href: "/services/ai-automation-services" },
                { title: "Ai Film Making & Video Production", href: "/services/ai-film-making-video-production" }
            ]
        }
    ];

    return (
        <section className="creative-tech-stack pt-space pb-space bg2-clr position-relative z-index-1" style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            backgroundPosition: 'center center',
            overflow: 'hidden'
        }}>
            {/* Subtle glow effect behind */}
            <div className="position-absolute top-50 start-0 translate-middle-y" style={{ width: '40vw', height: '40vw', background: 'radial-gradient(circle, rgba(227,255,4,0.03) 0%, rgba(0,0,0,0) 70%)', zIndex: -1, borderRadius: '50%' }}></div>

            <div className="container position-relative z-index-1" style={{ padding: '2rem 0' }}>
                <div className="row g-5 align-items-center">
                    {/* Left Column - Heading */}
                    <div className="col-lg-5 pe-lg-5" data-aos="fade-right" data-aos-duration={1500}>
                        <StackIllustration highlight={hoveredIndex ?? activeIndex} />
                        <div className="pricing-title pe-xl-5 mt-4">
                            <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                                Tech Stack
                            </div>
                            <h2 className="stitle mb-4" style={{
                                fontWeight: 500,
                                fontSize: 'clamp(2rem, 3.4vw, 3.2rem)',
                                lineHeight: '1.15',
                                letterSpacing: '-0.5px'
                            }}>
                                Our <span className="theme-clr" style={{ fontWeight: 500 }}>Creative</span><br className="d-none d-lg-block" />
                                Tech Stack
                            </h2>
                            <p className="about-sub mb-0">
                                A connected system designed to support every stage of business growth, from the first line of code to the campaign that scales it.
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Accordion */}
                    <div className="col-lg-7 ps-lg-5" data-aos="fade-left" data-aos-duration={1500}>
                        <div className="tech-stack-accordion mt-lg-0 mt-5 position-relative">
                            {techStack.map((item, index) => (
                                <div 
                                    key={index} 
                                    className="accordion-item transition-all mb-4 position-relative" 
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    style={{
                                        borderBottom: '1px solid color-mix(in srgb, var(--ink) 12%, transparent)',
                                        paddingBottom: '1.8rem',
                                        paddingTop: index !== 0 ? '1rem' : '0',
                                        zIndex: hoveredIndex === index ? 10 : 1
                                    }}
                                >
                                    {/* Floating Hover Image */}
                                    <div 
                                        className="hover-image-container position-absolute pointer-events-none d-none d-md-block"
                                        style={{
                                            width: '280px',
                                            height: '160px',
                                            borderRadius: '16px',
                                            overflow: 'hidden',
                                            // first row sits at the top of the list: drop its preview so it isn't cut off
                                            top: index === 0 ? '10px' : hoverImagePosition.top,
                                            left: hoverImagePosition.left,
                                            opacity: hoveredIndex === index ? 1 : 0,
                                            transform: hoveredIndex === index ? 'scale(1) translateY(0) rotate(2deg)' : 'scale(0.8) translateY(30px) rotate(0deg)',
                                            transition: 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
                                            zIndex: 20,
                                            boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                                            border: 'none'
                                        }}
                                    >
                                        <div className="position-absolute w-100 h-100" style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.4))' }}></div>
                                        <img src={item.img} alt={item.title} className="w-100 h-100 object-fit-cover transition-all" style={{ transform: hoveredIndex === index ? 'scale(1.1)' : 'scale(1)' }} />
                                    </div>

                                    <h3 
                                        className="accordion-header d-flex justify-content-between align-items-center mb-0"
                                        onClick={() => toggleAccordion(index)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <span 
                                            className="fw-normal" 
                                            style={{ 
                                                fontSize: '2rem',
                                                transition: 'all 0.4s ease',
                                                // --accent-text = lime on dark theme, ink on light theme
                                                color: activeIndex === index || hoveredIndex === index ? 'var(--accent-text)' : 'var(--ink)',
                                                letterSpacing: '0.5px',
                                                transform: hoveredIndex === index ? 'translateX(15px)' : 'translateX(0)'
                                            }}
                                        >
                                            {item.title}
                                        </span>
                                        <button
                                            className={`btn rounded-circle d-center cts-toggle${activeIndex === index ? ' is-open' : ''}`}
                                            style={{ width: '50px', height: '50px' }}
                                            aria-label={activeIndex === index ? "Collapse" : "Expand"}
                                        >
                                            <i className={`fas fa-arrow-${activeIndex === index ? 'up' : 'down'}`} style={{ fontSize: '18px' }}></i>
                                        </button>
                                    </h3>
                                    
                                    {/* grid 0fr -> 1fr animates to the real content height (smooth open AND close) */}
                                    <div
                                        className={`cts-collapse${activeIndex === index ? ' is-open' : ''}`}
                                        aria-hidden={activeIndex !== index}
                                    >
                                        <div className="cts-collapse-in">
                                        <div className="pt-4">
                                            <p className="mb-5 fs-5 ps-4 cts-desc" style={{ lineHeight: '1.8' }}>
                                                {item.content}
                                            </p>

                                            <ul className="list-unstyled ps-4 ms-1 d-flex flex-column gap-3 mb-4">
                                                {item.subServices.map((sub, sIdx) => (
                                                    <li key={sIdx} className="sub-service-item" style={{ 
                                                        transition: 'all 0.3s ease',
                                                        animation: activeIndex === index ? `fadeInUp 0.5s ease forwards ${sIdx * 0.15}s` : 'none',
                                                        opacity: 0
                                                    }}>
                                                        <Link href={sub.href} className="text-decoration-none d-flex align-items-center gap-3 group">
                                                            <span className="dot" style={{
                                                                width: '8px',
                                                                height: '8px',
                                                                borderRadius: '50%',
                                                                transition: 'all 0.3s ease'
                                                            }}></span>
                                                            <span className="sub-link-text" style={{ fontSize: '1.15rem', transition: 'all 0.3s ease' }}>{sub.title}</span>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(15px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .dot { background-color: #e9fe49; box-shadow: 0 0 10px rgba(233,254,73,0.5); }
                .sub-link-text { color: var(--ink-muted); }
                .sub-service-item:hover .dot {
                    transform: scale(1.5);
                    box-shadow: 0 0 15px rgba(233,254,73,0.8);
                }
                .sub-service-item:hover .sub-link-text {
                    color: var(--accent-text) !important;
                    transform: translateX(8px);
                }
                .cts-desc { color: var(--ink-muted); border-left: 2px solid var(--accent-text); }
                .cts-toggle { background: transparent; color: var(--ink-muted); border: 1px solid color-mix(in srgb, var(--ink) 15%, transparent); transition: all 0.4s ease; }
                .cts-toggle.is-open { background: #e9fe49; color: #000; border-color: transparent; box-shadow: 0 0 25px rgba(233,254,73,0.3); }
                /* light theme: no glowing lime, black accents instead */
                :global([data-theme="light"]) .dot { background-color: #110f0c; box-shadow: none; }
                :global([data-theme="light"]) .cts-toggle.is-open { background: #110f0c; color: #e9fe49; box-shadow: none; }
                .sub-link-text {
                    display: inline-block;
                }
                .cts-collapse {
                    display: grid;
                    grid-template-rows: 0fr;
                    opacity: 0;
                    transition: grid-template-rows 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease;
                }
                .cts-collapse.is-open {
                    grid-template-rows: 1fr;
                    opacity: 1;
                }
                .cts-collapse-in {
                    min-height: 0;
                    overflow: hidden;
                }
                .cts-collapse-in > div {
                    transform: translateY(-8px);
                    transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .cts-collapse.is-open .cts-collapse-in > div {
                    transform: none;
                }
            `}</style>

            {/* global: the illustration is a separate component, so scoped styles would not reach it */}
            <style jsx global>{`
                .cts-stack { display: block; width: 100%; max-width: 400px; height: auto; overflow: visible; color: var(--ink, #fff); }
                .cts-layer { animation: cts-float 5s ease-in-out var(--d) infinite; }
                .cts-lift { transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
                .cts-lift * { transition: fill 0.4s ease, stroke 0.4s ease, opacity 0.4s ease; }
                .cts-layer.is-on .cts-lift { transform: translateY(-10px); }
                .cts-top { fill: var(--bg2, #0b0b0b); stroke: rgba(233, 254, 73, 0.55); stroke-width: 1.2; }
                .cts-side { fill: rgba(233, 254, 73, 0.08); stroke: rgba(233, 254, 73, 0.35); stroke-width: 1; }
                .cts-side-r { fill: rgba(233, 254, 73, 0.16); }
                .cts-icon { fill: none; stroke: rgba(233, 254, 73, 0.7); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
                .cts-icon * { vector-effect: non-scaling-stroke; }
                .cts-link { stroke: rgba(233, 254, 73, 0.35); stroke-width: 1; stroke-dasharray: 3 3; }
                .cts-node { fill: rgba(233, 254, 73, 0.5); }
                .cts-label { fill: currentColor; opacity: 0.55; font-size: 13px; letter-spacing: 0.06em; text-transform: uppercase; }
                .cts-layer.is-on .cts-top { fill: #e9fe49; stroke: #e9fe49; }
                .cts-layer.is-on .cts-side { fill: rgba(233, 254, 73, 0.55); stroke: #e9fe49; }
                .cts-layer.is-on .cts-side-r { fill: rgba(233, 254, 73, 0.8); }
                .cts-layer.is-on .cts-icon { stroke: #0a0a0a; }
                .cts-layer.is-on .cts-link { stroke: #e9fe49; }
                .cts-layer.is-on .cts-node { fill: #e9fe49; }
                .cts-layer.is-on .cts-label { opacity: 1; fill: #e9fe49; }
                /* light theme: ink lines, active layer is a black slab with a lime icon */
                [data-theme="light"] .cts-top { fill: var(--surface); stroke: rgba(17, 15, 12, 0.45); }
                [data-theme="light"] .cts-side { fill: rgba(17, 15, 12, 0.04); stroke: rgba(17, 15, 12, 0.3); }
                [data-theme="light"] .cts-side-r { fill: rgba(17, 15, 12, 0.09); }
                [data-theme="light"] .cts-icon { stroke: rgba(17, 15, 12, 0.7); }
                [data-theme="light"] .cts-link { stroke: rgba(17, 15, 12, 0.3); }
                [data-theme="light"] .cts-node { fill: rgba(17, 15, 12, 0.45); }
                [data-theme="light"] .cts-layer.is-on .cts-top { fill: #110f0c; stroke: #110f0c; }
                [data-theme="light"] .cts-layer.is-on .cts-side { fill: #2b2824; stroke: #110f0c; }
                [data-theme="light"] .cts-layer.is-on .cts-side-r { fill: #3a362f; }
                [data-theme="light"] .cts-layer.is-on .cts-icon { stroke: #e9fe49; }
                [data-theme="light"] .cts-layer.is-on .cts-link { stroke: #110f0c; }
                [data-theme="light"] .cts-layer.is-on .cts-node { fill: #110f0c; }
                [data-theme="light"] .cts-layer.is-on .cts-label { fill: #110f0c; }
                @keyframes cts-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
                @media (prefers-reduced-motion: reduce) { .cts-layer { animation: none; } }
                @media (max-width: 991px) { .cts-stack { max-width: 320px; margin: 0 auto; } }
            `}</style>
        </section>
    );
}

