import { urlForImage } from "@/sanity/lib/image"
import CaseStackCards from "../elements/CaseStackCards"

// Picks the artwork that matches the case-study title (same on every page)
const caseImage = (item) => {
    const t = (item.title || '').toLowerCase()
    if (/social media|checklist/.test(t)) return "/assets/img/case/social-media-insights.png"
    if (/transform|challenge|opportunit/.test(t)) return "/assets/img/case/transforming-challenges.png"
    if (item.image && item.image.asset) return urlForImage(item.image).url()
    return item.imageUrl || "/assets/img/case/social-media-insights.png"
}

// Services shown on each card: uses item.tags / item.services from Sanity when present
const caseTags = (item) => {
    const own = item.tags || item.services
    if (Array.isArray(own) && own.length) return own.slice(0, 4)
    const c = (item.category || '').toLowerCase()
    if (c.includes('brand')) return ['Brand Strategy', 'Visual Identity', 'Messaging']
    if (c.includes('dev') || c.includes('web')) return ['UX / UI', 'Web Development', 'Performance']
    return ['Social Strategy', 'Content Creation', 'Analytics']
}

const caseIcon = (item) => {
    const c = (item.category || '').toLowerCase()
    if (c.includes('brand')) return 'fa-gem'
    if (c.includes('dev') || c.includes('web')) return 'fa-code'
    return 'fa-wand-magic-sparkles'
}

const DEFAULT_CASES = [
    { _key: '1', title: "A Simple Social Media Marketing Checklist", category: "Creative", link: "/study-details", imageUrl: "/assets/img/case/social-media-insights.png" },
    { _key: '2', title: "Transforming Challenges into Opportunities", category: "Branding", link: "/study-details", imageUrl: "/assets/img/case/transforming-challenges.png" },
    { _key: '3', title: "A Simple Social Media Marketing Checklist", category: "Creative", link: "/study-details", imageUrl: "/assets/img/case/social-media-insights.png" },
    { _key: '4', title: "Transforming Challenges into Opportunities", category: "Branding", link: "/study-details", imageUrl: "/assets/img/case/transforming-challenges.png" },
]

export default function CaseStudy1({ data }) {
    const cases = data?.cases?.length ? data.cases : DEFAULT_CASES
    const items = cases.map((item, i) => ({
        _key: item._key || i,
        category: item.category || 'Case Study',
        title: item.title || 'Case Study Title',
        desc: item.description || 'Explore how we helped this brand achieve their goals and transform their digital presence.',
        image: caseImage(item),
        link: item.link || '/study-details',
        tags: caseTags(item),
        icon: caseIcon(item),
    }))

    return (
        <section className="csx-section">
            <div className="container">
                <div className="section-title text-center csx-head" data-aos="fade-up" data-aos-duration="1000">
                    <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-xxl-7 mb-xl-6 mb-5">
                        {data?.tagline || 'PORTFOLIO & CASE STUDIES'}
                    </div>
                    <h2 className="stitle mb-4" dangerouslySetInnerHTML={{ __html: data?.heading || 'Where Vision Meets <span class="theme-clr" style="font-style: normal;">Measurable Results</span>' }} />
                    <p className="csx-intro">
                        {data?.description || 'Explore how businesses like yours achieved measurable growth—from 3X ROI to higher conversions and scalable product development—through strategy, technology, and creative execution.'}
                    </p>
                </div>

                <CaseStackCards items={items} />
            </div>
        </section>
    )
}
