import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { blogs } from "@/components/data/blogs"

export const metadata = {
    title: "Creative, AI & Digital Marketing Insights | Aktivacity",
    description: "Explore AI, creative, digital marketing, branding, and development insights from Aktivacity, with strategies and trends designed to help businesses grow smarter.",
    alternates: {
        canonical: "https://aktivacity.com/blog/",
    },
    openGraph: {
        title: "Creative, AI & Digital Marketing Insights | Aktivacity",
        description: "Explore AI, creative, digital marketing, branding, and development insights from Aktivacity, with strategies and trends designed to help businesses grow smarter.",
    },
    robots: {
        index: true,
        follow: true,
    },
}

export default function Blogs() {
    return (
        <Layout
            headerStyle={2}
            footerStyle={3}
            // same split hero as the About & Services pages
            breadcrumbHero={{
                handImage: "/assets/img/about/hero-diamond-orbit.png",
                still: true,
                centered: true,
                imageWidth: "min(36vw, 560px)",
                primaryLabel: "Read Articles",
                primaryTarget: "#blog-list",
                secondaryLabel: "Get In Touch",
                secondaryHref: "/contact",
            }}
            breadcrumbTitle={'Insights on AI, <br/> Marketing & <br/> <span class="theme-clr">Digital Growth</span>'}
            breadcrumbLabel="BLOG"
            breadcrumbFullScreen
            breadcrumbSubTitle="AI, SEO, and digital insights to help businesses grow smarter."
        >
            <section id="blog-list" className="blog-grid pt-space pb-space">
                <div className="container">
                    <div className="row g-xxl-7 g-xl-6 g-6">
                        {blogs.map((blog) => (
                            <div key={blog.href} className="col-lg-3 col-md-6 col-sm-6">
                                <article className="blog-widget-item h-100">
                                    <div className="thumb w-100 overflow-hidden mb-xxl-7 mb-xl-6 mb-4">
                                        <Link href={blog.href}>
                                            <img src={blog.img} alt={blog.title} className="w-100 overflow-hidden" style={{ aspectRatio: '16/9', objectFit: 'cover', borderRadius: '8px' }} />
                                        </Link>
                                    </div>
                                    <div className="blog-cont">
                                        <div className="d-flex align-items-center flex-wrap gap-2 mb-3">
                                            <Link href={blog.href} className="radius-btn cmn-border radius100 py-1 px-3 theme-clr style-2 flex-shrink-0" style={{ fontSize: '0.75rem' }}>
                                                {blog.category}
                                                <span className="rot60 d-inline-block ml-10">
                                                    <i className="fas fa-arrow-up theme-clr" />
                                                </span>
                                            </Link>
                                            <span className="bspan-clr" style={{ fontSize: '0.75rem' }}>
                                                {blog.date} &bull; {blog.readTime}
                                            </span>
                                        </div>
                                        <h5>
                                            <Link href={blog.href} className="white-clr">
                                                {blog.title}
                                            </Link>
                                        </h5>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    )
}