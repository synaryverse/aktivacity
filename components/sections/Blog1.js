import Link from "next/link"
import { blogs } from "@/components/data/blogs"

export default function Blog1({ data }) {
    return (
        <>
            <section className="home-blog-version1 pb-space pt-space" style={{ paddingTop: '110px' }}>
                <div className="container zindex position-relative">
                    <div className="mb-xxl-15 mb-xl-12 mb-lg-10 mb-md-10 mb-sm-10 mb-9 d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-4">
                        <div className="pricing-title">
                            <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-xxl-2 py-2 px-xxl-4 px-4 theme-clr gap-xxl-4 gap-3 mb-4">
                                {data?.tagline || 'BLOG & News'}
                            </div>
                            <h2 className="stitle text-white mb-4" dangerouslySetInnerHTML={{ __html: data?.heading || 'Insights on <span class="fw-400 theme-clr" style="font-style: normal;">Tech, AI & Digital Growth</span>' }} />
                            <p className="text-white opacity-75 fs-5 mb-0" style={{ maxWidth: '800px' }}>
                                Stay updated with practical insights on AI, marketing, development, and digital growth covering trends, strategies, and real-world applications that help businesses perform better.
                            </p>
                        </div>
                        <div className="d-none d-md-block flex-shrink-0">
                            <Link href="/blogs/" className="btn btn-outline-theme rounded-pill py-3 px-5 fw-bold fs-5 text-uppercase theme-border theme-clr bg-transparent">
                                View All Blogs
                            </Link>
                        </div>
                    </div>
                    <div className="row g-xxl-7 g-xl-6 g-4">
                        {blogs.slice(0, 4).map((blog, index) => (
                            <div key={index} className="col-lg-3 col-md-6 col-sm-6">
                                <div className="blog-widget-item">
                                    <div className="thumb w-100 overflow-hidden mb-xxl-7 mb-xl-6 mb-4">
                                        <Link href={blog.href}>
                                            <img src={blog.img} alt={blog.title} className="w-100 overflow-hidden" style={{ cursor: 'pointer' }} />
                                        </Link>
                                    </div>
                                    <div className="blog-cont">
                                        <div className="d-flex align-items-center flex-wrap gap-2 mb-3">
                                            <Link href={blog.href} className="radius-btn cmn-border radius100 py-1 px-3 theme-clr style-2 flex-shrink-0" style={{ fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
                                                {blog.category}
                                                <span className="rot60 d-inline-block ml-10">
                                                    <i className="fas fa-arrow-up theme-clr" />
                                                </span>
                                            </Link>
                                            <span className="bspan-clr" style={{ fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
                                                {blog.date} &bull; {blog.readTime}
                                            </span>
                                        </div>
                                        <h5 style={{ lineHeight: '1.4' }}>
                                            <Link href={blog.href} className="white-clr">
                                                {blog.title}
                                            </Link>
                                        </h5>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 text-center d-block d-md-none" data-aos="fade-up" data-aos-duration="1400">
                        <Link href="/blogs/" className="btn btn-outline-theme rounded-pill py-3 px-5 fw-bold fs-5 text-uppercase theme-border theme-clr bg-transparent mt-4">
                            View All Blogs
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}
