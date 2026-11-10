const POINTS = [
    { icon: 'fa-wand-magic-sparkles', title: 'AI-driven workflows', desc: 'Automation and AI tools built into every stage of delivery.' },
    { icon: 'fa-chart-line', title: 'Data-backed decision making', desc: 'Every choice is measured, tested and tied to outcomes.' },
    { icon: 'fa-layer-group', title: 'Cross-functional execution', desc: 'Engineers, designers and strategists working as one team.' },
]

export default function AboutStory() {
    return (
        <section id="about-story" className="abx-story">
            <div className="container">
                <div className="row g-5 align-items-center">
                    {/* Visual */}
                    <div className="col-lg-6">
                        <div className="abx-visual" data-aos="fade-up" data-aos-duration={1400}>
                            <div className="abx-visual-main">
                                <img src="/assets/img/about/about_team_strategy.png" alt="Aktivacity team planning a project together" loading="lazy" />
                            </div>
                            <div className="abx-visual-inset d-none d-sm-block">
                                <img src="/assets/img/about/about_ai_tech.png" alt="AI technology illustration" loading="lazy" />
                            </div>
                            <span className="abx-chip">
                                <i className="fas fa-bolt" />
                                AI · Strategy · Execution
                            </span>
                        </div>
                    </div>

                    {/* Copy */}
                    <div className="col-lg-6">
                        <div className="ps-xl-4">
                            <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-5" data-aos="fade-up" data-aos-duration={1000}>
                                ABOUT AKTIVACITY
                            </div>
                            <h2 className="stitle mb-4" data-aos="fade-up" data-aos-duration={1200}>
                                Our Story &amp; <span className="theme-clr">Purpose</span>
                            </h2>
                            <div className="abx-copy" data-aos="fade-up" data-aos-duration={1400}>
                                <p className="abx-lead">
                                    In a fast-changing digital world, businesses often struggle to manage separate teams for technology, marketing, and design. Aktivacity was created to simplify that complexity.
                                </p>
                                <p>
                                    What started as a vision to connect creativity with advanced technology has evolved into a unified system where AI, strategy, and execution work together. The goal is simple—help businesses move faster, make smarter decisions, and achieve sustainable growth.
                                </p>
                                <p>
                                    Today, Aktivacity supports startups, SMEs, and enterprises by delivering solutions that are built to scale, adapt, and perform in competitive markets.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Built differently */}
                <div className="abx-diff">
                    <div className="abx-diff-head" data-aos="fade-up" data-aos-duration={1200}>
                        <div>
                            <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                                Built Differently
                            </div>
                            <h3 className="stitle mb-0 abx-diff-title">
                                AI-First, <span className="theme-clr">Execution-Focused</span>
                            </h3>
                        </div>
                        <p className="about-sub mb-0">
                            Traditional agencies focus on services. Aktivacity focuses on outcomes. Every project is approached with:
                        </p>
                    </div>
                    <ul className="abx-diff-list" data-aos="fade-up" data-aos-duration={1400}>
                        {POINTS.map((p) => (
                            <li key={p.title} className="abx-card">
                                <span className="abx-card-ico"><i className={`fas ${p.icon}`} /></span>
                                <h4>{p.title}</h4>
                                <p>{p.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
