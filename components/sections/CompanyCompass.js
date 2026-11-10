'use client'

const coreValues = [
    { title: "Innovation First", desc: "Constantly exploring AI and new technologies to stay ahead", icon: "fas fa-microchip" },
    { title: "True Partnership", desc: "Working as an extension of your team, not just a service provider", icon: "fas fa-handshake" },
    { title: "Data + Creativity", desc: "Decisions backed by insights, executed with creativity", icon: "fas fa-chart-line" },
    { title: "Integrity & Impact", desc: "Focused on results that create real value, with transparency at every step", icon: "fas fa-shield-alt" },
]

export default function CompanyCompass() {
    return (
        <section className="company-compass abx-compass">
            <div className="container">
                {/* Header */}
                <div className="text-center abx-head" data-aos="fade-up" data-aos-duration={1000}>
                    <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-5">
                        OUR COMPASS
                    </div>
                    <h2 className="stitle mb-4">
                        What <span className="theme-clr">Drives</span> Us
                    </h2>
                    <p className="about-sub mx-auto mb-0">
                        The vision we work toward, the mission behind every project, and the values that shape how we build with our clients.
                    </p>
                </div>

                {/* Vision & Mission */}
                <div className="abx-vm" data-aos="fade-up" data-aos-duration={1300}>
                    <article className="abx-card abx-vm-card">
                        <div className="abx-vm-top">
                            <span className="abx-card-ico"><i className="fas fa-eye" /></span>
                            <h3>Our Vision</h3>
                        </div>
                        <p>
                            To transform brands in a way that they can lead and dominate the industry with full potential by leveraging technology, innovation, human-connection, and the digital landscape.
                        </p>
                    </article>
                    <article className="abx-card abx-vm-card">
                        <div className="abx-vm-top">
                            <span className="abx-card-ico"><i className="fas fa-rocket" /></span>
                            <h3>Our Mission</h3>
                        </div>
                        <p>
                            To provide digital solutions that include AI innovation and cutting-edge technology that fuels the sustainable growth for our clients.
                        </p>
                    </article>
                </div>

                {/* Core values */}
                <div className="abx-values-head" data-aos="fade-up">
                    <div>
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                            Core Values
                        </div>
                        <h3 className="stitle mb-0" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
                            Principles We <span className="theme-clr">Work By</span>
                        </h3>
                    </div>
                    <p className="about-sub mb-0">
                        Four commitments that guide every decision, every deliverable and every partnership.
                    </p>
                </div>

                <ul className="abx-values">
                    {coreValues.map((value, index) => (
                        <li key={value.title} className="abx-value" data-aos="fade-up" data-aos-delay={index * 120}>
                            <div className="abx-value-top">
                                <span className="abx-value-ico"><i className={value.icon} /></span>
                                <span className="abx-value-num">0{index + 1}</span>
                            </div>
                            <h4>{value.title}</h4>
                            <p>{value.desc}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
