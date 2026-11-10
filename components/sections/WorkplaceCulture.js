'use client'
import Link from 'next/link';

const CULTURE = [
    { icon: 'fa-microchip', title: 'Daily AI Workshops', desc: 'Hands-on sessions to learn and apply new AI tools.' },
    { icon: 'fa-bolt', title: 'Creative Sprints', desc: 'Short, focused bursts that turn ideas into work.' },
    { icon: 'fa-seedling', title: 'Growth Every Day', desc: 'Room to build skills and advance your career.' },
]

export default function WorkplaceCulture() {
    return (
        <>
            <section className="workplace-culture abx-culture">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        {/* Copy */}
                        <div className="col-lg-6 order-2 order-lg-1" data-aos="fade-up" data-aos-duration={1300}>
                            <div className="pe-xl-4">
                                <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-5">
                                    CULTURE
                                </div>
                                <h2 className="stitle mb-4">
                                    More Than a <span className="theme-clr">Workplace</span>
                                </h2>
                                <p className="about-sub mb-5">
                                    The atmosphere at Aktivacity thrives on the dynamic collaboration of engineers, strategists and designers&apos; ideas and energy. We value ongoing growth and focus on daily development in AI-focused workshops, creative sprints, and creating an energetic environment that is favorable for personal development and professional advancement.
                                </p>
                                <ul className="abx-culture-list">
                                    {CULTURE.map((c) => (
                                        <li key={c.title}>
                                            <span className="abx-culture-ico"><i className={`fas ${c.icon}`} /></span>
                                            <span>
                                                <strong>{c.title}</strong>
                                                <small>{c.desc}</small>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="col-lg-6 order-1 order-lg-2" data-aos="fade-up" data-aos-duration={1500}>
                            <div className="abx-culture-media">
                                <img src="/assets/img/about/about_creative_workspace.png" alt="Aktivacity workplace culture" loading="lazy" />
                                <span className="abx-culture-tag">
                                    <i className="fas fa-users" />
                                    Engineers · Strategists · Designers
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bridge Section */}
            <section className="bridge-section pt-xxl-15 pt-xl-12 pt-lg-10 pt-9 pb-0 bg1-clr text-center">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10" data-aos="fade-up" data-aos-duration={1000}>
                            <div className="bridge-content mb-xxl-10 mb-xl-8 mb-6">
                                <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                                    Leadership
                                </div>
                                <h2 className="stitle mb-4">
                                    The Minds Behind <span className="theme-clr">The Magic</span>
                                </h2>
                                <p className="about-sub mb-xxl-10 mb-xl-8 mb-7 mx-auto">
                                    A cross-functional team of engineers, designers, AI specialists, and strategists working together to turn ideas into scalable solutions.
                                </p>
                                
                                <div className="leadership-cta-box d-inline-flex flex-wrap align-items-center justify-content-center gap-xxl-8 gap-4 py-2 px-xxl-10 px-xl-8 px-5 rounded-pill" 
                                     style={{ 
                                         background: 'rgba(255, 255, 255, 0.03)', 
                                         border: '1px solid rgba(255, 255, 255, 0.08)',
                                         backdropFilter: 'blur(5px)',
                                         minWidth: 'min(90%, 500px)'
                                     }}>
                                    <span className="white-clr fs-6 opacity-75">Want to talk to our leadership?</span>
                                    <Link href="/contact" className="radius-btn d-inline-flex radius100 py-2 px-4 theme-border theme-clr gap-3 style-2 transition-all">
                                        Get in Touch
                                        <span className="rot60 d-inline-block">
                                            <i className="fas fa-arrow-up theme-clr" />
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx global>{`
                .bridge-section .leadership-cta-box { background: var(--card-bg) !important; border-color: var(--card-border) !important; }
                .bridge-section .leadership-cta-box > span { color: var(--ink-muted) !important; opacity: 1 !important; }
            `}</style>
        </>
    );
}
