'use client'

export default function CompanyCompass() {
    const coreValues = [
        {
            title: "Innovation First",
            desc: "Constantly exploring AI and new technologies to stay ahead",
            icon: "fas fa-microchip"
        },
        {
            title: "True Partnership",
            desc: "Working as an extension of your team, not just a service provider",
            icon: "fas fa-handshake"
        },
        {
            title: "Data + Creativity",
            desc: "Decisions backed by insights, executed with creativity",
            icon: "fas fa-chart-line"
        },
        {
            title: "Integrity & Impact",
            desc: "Focused on results that create real value, with transparency at every step",
            icon: "fas fa-shield-alt"
        }
    ];

    return (
        <section className="company-compass pt-space pb-space bg1-clr">
            <div className="container">
                {/* Header */}
                <div className="row justify-content-center mb-xxl-15 mb-xl-12 mb-lg-10 mb-9">
                    <div className="col-lg-8 text-center" data-aos="fade-up" data-aos-duration={1000}>
                        <div className="pricing-title">
                            <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-8 mb-xl-6 mb-5">
                                OUR COMPASS
                            </div>
                            <h2 className="stitle mb-4">
                                What <span className="theme-clr">Drives</span> Us
                            </h2>
                            <p className="about-sub mx-auto mb-0">
                                The vision we work toward, the mission behind every project, and the values that shape how we build with our clients.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Vision & Mission Row */}
                <div className="row g-xxl-8 g-4 mb-xxl-15 mb-xl-12 mb-lg-10 mb-9">
                    <div className="col-lg-6" data-aos="fade-right" data-aos-duration={1200}>
                        <div className="vision-mission-card p-xxl-10 p-xl-8 p-lg-6 p-5 h-100 rounded-5 transition-all">
                            <div className="d-flex align-items-center gap-4 mb-4">
                                <div className="icon-box cc-ico d-center rounded-circle" style={{ width: '60px', height: '60px' }}>
                                    <i className="fas fa-eye fs-4"></i>
                                </div>
                                <h3 className="white-clr m-0" style={{ fontSize: '2rem', fontWeight: 500 }}>Our Vision</h3>
                            </div>
                            <p className="white-clr opacity-75 fs-5" style={{ lineHeight: '1.8' }}>
                                To transform brands in a way that they can lead and dominate the industry with full potential by leveraging technology, innovation, human-connection, and the digital landscape.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-6" data-aos="fade-left" data-aos-duration={1200}>
                        <div className="vision-mission-card is-accent p-xxl-10 p-xl-8 p-lg-6 p-5 h-100 rounded-5 transition-all">
                            <div className="d-flex align-items-center gap-4 mb-4">
                                <div className="icon-box cc-ico is-solid d-center rounded-circle" style={{ width: '60px', height: '60px' }}>
                                    <i className="fas fa-rocket fs-4"></i>
                                </div>
                                <h3 className="white-clr m-0" style={{ fontSize: '2rem', fontWeight: 500 }}>Our Mission</h3>
                            </div>
                            <p className="white-clr opacity-75 fs-5" style={{ lineHeight: '1.8' }}>
                                To provide digital solutions that include AI innovation and cutting-edge technology that fuels the sustainable growth for our clients.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Core Values Section Title */}
                <div className="row mb-xxl-10 mb-xl-8 mb-5 mt-xxl-15">
                    <div className="col-lg-8" data-aos="fade-up">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                            Core Values
                        </div>
                        <h3 className="stitle mb-3" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
                            Principles We <span className="theme-clr">Work By</span>
                        </h3>
                        <p className="about-sub mb-0">
                            Four commitments that guide every decision, every deliverable and every partnership.
                        </p>
                    </div>
                </div>

                {/* Core Values Grid */}
                <div className="row g-xxl-7 g-4">
                    {coreValues.map((value, index) => (
                        <div key={index} className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay={index * 150}>
                            <div className="value-card p-xxl-8 p-xl-6 p-5 rounded-4 h-100">
                                <div className="cc-val-ico mb-4">
                                    <i className={`${value.icon} fs-3`}></i>
                                </div>
                                <h5 className="white-clr mb-3 fs-4" style={{ fontWeight: 500 }}>{value.title}</h5>
                                <p className="cc-muted mb-0" style={{ fontSize: '1rem', lineHeight: 1.6 }}>
                                    {value.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
                /* cards: flat, theme-aware (same card style as the Services page) */
                .company-compass .vision-mission-card,
                .company-compass .value-card {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    box-shadow: none;
                    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s ease;
                }
                .company-compass .vision-mission-card.is-accent { border-color: rgba(233, 254, 73, 0.25); }
                .company-compass .value-card:hover { transform: translateY(-6px); border-color: rgba(233, 254, 73, 0.5); }
                .company-compass .vision-mission-card p,
                .company-compass .cc-muted { color: var(--ink-muted) !important; opacity: 1 !important; }

                /* icons: lime on dark theme; lime glyph on a dark tile on the light theme */
                .company-compass .cc-ico { background: rgba(233, 254, 73, 0.1); color: #e9fe49; }
                .company-compass .cc-ico.is-solid { background: #e9fe49; color: #000; }
                .company-compass .cc-val-ico { display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 14px; background: rgba(255, 255, 255, 0.04); color: #e9fe49; }

                [data-theme="light"] .company-compass .vision-mission-card.is-accent { border-color: var(--card-border); }
                [data-theme="light"] .company-compass .value-card:hover { border-color: #110f0c; }
                [data-theme="light"] .company-compass .cc-ico,
                [data-theme="light"] .company-compass .cc-ico.is-solid,
                [data-theme="light"] .company-compass .cc-val-ico { background: #110f0c; color: #e9fe49; }
            `}</style>
        </section>
    );
}
