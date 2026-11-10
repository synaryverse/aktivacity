import Link from "next/link"

const DEFAULT_RESULTS = [
    'Your team moves faster, with fewer bottlenecks and clearer direction.',
    'From design to development to marketing, everything works together seamlessly.',
    'Your brand stays consistent, execution stays sharp, and growth stays optimized.'
]

const RESULT_META = [
    { icon: 'fa-bolt', label: 'Speed' },
    { icon: 'fa-layer-group', label: 'Alignment' },
    { icon: 'fa-chart-line', label: 'Growth' },
]

export default function Product1({ data }) {
    const results = data?.resultsList?.length ? data.resultsList : DEFAULT_RESULTS

    return (
        <section className="wcu-section">
            <div className="container">
                <div className="row g-5 align-items-center">
                    {/* Visual */}
                    <div className="col-lg-6">
                        <div className="wcu-visual" data-aos="fade-up" data-aos-duration={1400}>
                            <div className="wcu-main-img">
                                <img src="/assets/img/about/about_team_strategy.png" alt="Aktivacity hybrid team of engineers and designers planning a project" loading="lazy" />
                            </div>
                            <div className="wcu-inset-img d-none d-sm-block">
                                <img src="/assets/img/about/about_creative_workspace.png" alt="AI-assisted design and development workflow" loading="lazy" />
                            </div>
                            <div className="wcu-badge">
                                <span className="wcu-badge-icon"><i className="fas fa-wand-magic-sparkles" /></span>
                                <span>
                                    <strong>AI-First</strong>
                                    <small>Engineers + Artists</small>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="col-lg-6">
                        <div className="wcu-content ps-xl-4">
                            <span className="wcu-tag" data-aos="fade-up" data-aos-duration={1000}>
                                <span className="wcu-dot" />
                                {data?.tagline || 'WHY CHOOSE US'}
                            </span>
                            <h2
                                className="stitle wcu-title"
                                data-aos="fade-up"
                                data-aos-duration={1200}
                                dangerouslySetInnerHTML={{ __html: data?.heading || 'AI-First Creative <br><span class="theme-clr" style="font-style: normal;">& Growth Execution</span>' }}
                            />
                            <p className="wcu-lead" data-aos="fade-up" data-aos-duration={1400}>
                                {data?.subHeading || 'Moving beyond traditional agency services, we combine strategy with modern, AI-first technology and efficient workflows. With our hybrid team of engineers and artists, we bring everything under one roof, so you don’t have to juggle multiple vendors.'}
                            </p>

                            <h3 className="wcu-results-title" data-aos="fade-up" data-aos-duration={1500}>
                                {data?.resultsTitle || 'THE RESULT?'}
                            </h3>
                            <ul className="wcu-results">
                                {results.map((item, idx) => {
                                    const meta = RESULT_META[idx % RESULT_META.length]
                                    return (
                                        <li key={idx} className="wcu-result" data-aos="fade-up" data-aos-duration={1500 + idx * 150}>
                                            <span className="wcu-result-icon"><i className={`fas ${meta.icon}`} /></span>
                                            <span className="wcu-result-body">
                                                <span className="wcu-result-num">0{idx + 1}</span>
                                                <span className="wcu-result-text">{item}</span>
                                            </span>
                                        </li>
                                    )
                                })}
                            </ul>

                            <Link href="/contact" className="wcu-cta" data-aos="fade-up" data-aos-duration={1800}>
                                Start a project
                                <i className="fas fa-arrow-right" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
