import Link from "next/link"
import ServicesHero from "../elements/ServicesHero"

export default function Breadcrumb({ breadcrumbTitle, breadcrumbSubTitle, breadcrumbLabel, fullScreen, hero }) {
    if (hero) {
        return (
            <section className="sh-banner position-relative">
                <ServicesHero title={breadcrumbTitle} subtitle={breadcrumbSubTitle} {...hero} />
            </section>
        )
    }
    return (
        <>

            {fullScreen && <style>{`.bc-full .breadcrumnd{transition:border-color .3s ease}.bc-full .breadcrumnd:hover{border-color:#e9fe49 !important}.bc-full .breadcrumnd li,.bc-full .breadcrumnd a{transition:color .3s ease}.bc-full .breadcrumnd:hover li,.bc-full .breadcrumnd:hover a{color:#e9fe49 !important}`}</style>}
            <section className={"breadcrumnd-banner position-relative" + (fullScreen ? " bc-full" : "")} style={fullScreen ? { minHeight: "100vh", paddingTop: "100px", paddingBottom: "60px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" } : undefined}>
                <div className="container" style={fullScreen ? { width: "100%" } : undefined}>
                    <div className="row g-5 justify-content-center">
                        <div className="col-lg-10">
                            <div className="breadcrumnd-content text-center">
                                <h1 className="white mb-xxl-10 mb-xl-8 mb-6" data-aos="zoom-in-left" data-aos-duration={1800} style={{ fontSize: fullScreen ? 'clamp(2.4rem, 5.5vw, 4.2rem)' : 'clamp(1.8rem, 4vw, 2.8rem)', lineHeight: fullScreen ? '1.25' : '1.3', fontWeight: fullScreen ? 500 : undefined }} dangerouslySetInnerHTML={{ __html: breadcrumbTitle }}>
                                </h1>
                                {breadcrumbSubTitle && (
                                    <p className="text-white fs-5 opacity-75 mb-xxl-10 mb-xl-8 mb-6 mx-auto" style={{ maxWidth: '800px' }} data-aos="fade-up" data-aos-duration={1900}>
                                        {breadcrumbSubTitle}
                                    </p>
                                )}
                                <ul className="breadcrumnd d-inline-flex align-items-center gap-2 pra-border radius100 py-xxl-3 py-2 px-xxl-4 px-4" data-aos="zoom-in-right" data-aos-duration={2000}>
                                    <li>
                                        <Link href="/" className="text-uppercase htheme">
                                            Home
                                        </Link>
                                    </li>
                                    <li>
                                        <span className="rot60 d-inline-block">
                                            <i className="fas fa-arrow-up" />
                                        </span>
                                    </li>
                                    <li className="theme-clr text-uppercase">
                                        {breadcrumbLabel || breadcrumbTitle}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                {/*Element*/}
                {/* <img src="/assets/img/element/download.png" alt="img" className="cmn-dots" /> */}
                <div className="cmn-svg-shape cmn-svg">
                    <svg width={211} height={211} viewBox="0 0 211 211" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M153.353 98.3617V190.413H210V1H20.5872V57.6468H112.638L2 168.285L42.7149 209L153.353 98.3617Z" stroke="url(#paint0_linear_6584_3026)" strokeWidth={2} />
                        <defs>
                            <linearGradient id="paint0_linear_6584_3026" x1="416.867" y1="-216.267" x2="8.49998" y2="192.1" gradientUnits="userSpaceOnUse">
                                <stop offset={2} stopColor="#E3FF04" />
                                <stop offset={1} stopColor="#FF7425" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
            </section>

        </>
    )
}
