
import Link from "next/link"
import { urlForImage } from "@/sanity/lib/image"
import AiUseCasesSlider from "../elements/AiUseCasesSlider"

// Picks the artwork that matches the case-study title (same on every page)
const caseImage = (item) => {
    const t = (item.title || '').toLowerCase()
    if (/social media|checklist/.test(t)) return "/assets/img/case/social-media-insights.png"
    if (/transform|challenge|opportunit/.test(t)) return "/assets/img/case/transforming-challenges.png"
    if (item.image && item.image.asset) return urlForImage(item.image).url()
    return item.imageUrl || "/assets/img/case/social-media-insights.png"
}

export default function CaseStudy1({ data }) {
    const cases = data?.cases || [
        {
            _key: '1',
            title: "A Simple Social Media Marketing Checklist",
            category: "Creative",
            link: "/study-details",
            imageUrl: "/assets/img/case/social-media-insights.png"
        },
        {
            _key: '2',
            title: "Transforming Challenges into Opportunities",
            category: "Branding",
            link: "/study-details",
            imageUrl: "/assets/img/case/transforming-challenges.png"
        },
        {
            _key: '3',
            title: "A Simple Social Media Marketing Checklist",
            category: "Creative",
            link: "/study-details",
            imageUrl: "/assets/img/case/social-media-insights.png"
        },
        {
            _key: '4',
            title: "Transforming Challenges into Opportunities",
            category: "Branding",
            link: "/study-details",
            imageUrl: "/assets/img/case/transforming-challenges.png"
        }
    ]

    return (
        <>

            <section className="case-study-vsesion01 bg2-clr pb-space" style={{ paddingTop: '100px' }}>
                <div className="container">
                    <div className="section-title text-center mb-xxl-15 mb-xl-10 mb-8" data-aos="fade-up" data-aos-duration="1000">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-xxl-7 mb-xl-6 mb-5">
                            {data?.tagline || 'PORTFOLIO & CASE STUDIES'}
                        </div>
                        <h2 className="stitle mb-xxl-8 mb-xl-7 mb-xl-5 mb-4 text-white" dangerouslySetInnerHTML={{ __html: data?.heading || 'Where Vision Meets <span class="theme-clr" style="font-style: normal;">Measurable Results</span>' }} />
                        <p className="white-clr mb-0 fs-5" style={{ maxWidth: '800px', margin: '0 auto', opacity: 0.8 }}>
                            {data?.description || 'Explore how businesses like yours achieved measurable growth—from 3X ROI to higher conversions and scalable product development—through strategy, technology, and creative execution.'}
                        </p>
                    </div>
                    <div className="mt-10">
                        <AiUseCasesSlider slides={cases.map((item, index) => ({
                            category: item.category || "Case Study",
                            title: item.title || "Case Study Title",
                            desc: item.description || "Explore how we helped this brand achieve their goals and transform their digital presence.",
                            image: caseImage(item),
                            link: item.link || "/study-details"
                        }))} />
                    </div>
                </div>
            </section>
        </>
    )
}
