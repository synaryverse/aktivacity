
'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    spaceBetween: 16,
    speed: 1500,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    navigation: {
        prevEl: ".cmn-prev",
        nextEl: ".cmn-next",
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1199: {
            slidesPerView: 3,
        },
    },
}

import { urlForImage } from "@/sanity/lib/image"

export default function Testimonial1({ data }) {
    const testimonialData = data?.testimonials || [
        {
            name: "Ahmed K.",
            img: "/assets/img/external/daniel.jpg",
            logo: "/assets/img/icons/google-ads.png",
            source: "Google",
            rating: "5.0",
            text: "Aktivacity transformed our vision into a high-performing SaaS platform with AI-driven marketing that tripled our user base. True full-service tech & digital agency partners!"
        },
        {
            name: "Sarah M.",
            img: "/assets/img/external/sarah.jpg",
            logo: "/assets/img/icons/trustpilot.png",
            source: "Trustpilot",
            rating: "5.0",
            text: "From UI/UX design to explainer videos, their end-to-end solutions delivered investor-ready results. Highly recommend this Software Development Company in Pakistan."
        },
        {
            name: "Michael Brown",
            img: "/assets/img/external/michael.jpg",
            logo: "/assets/img/icons/clutch-icon.png",
            source: "Clutch",
            rating: "5.0",
            text: "Exceptional quality and attention to detail. The AI-powered insights they provided allowed us to scale our operations much faster than anticipated."
        },
        {
            name: "Emily Davis",
            img: "/assets/img/external/emily.jpg",
            logo: "/assets/img/icons/google-ads.png",
            source: "Google",
            rating: "5.0",
            text: "Stunning design and smooth user experience. The team at Aktivacity really knows how to create digital products that people love to use."
        },
        {
            name: "Robert Wilson",
            img: "/assets/img/external/robert.jpg",
            logo: "/assets/img/icons/trustpilot.png",
            source: "Trustpilot",
            rating: "5.0",
            text: "Communication was seamless and the results were measurable. I highly recommend them for any complex web or app development needs."
        }
    ]

    return (
        <>
            <section className="testimonial-section pt-10 pb-100 position-relative">
                <div className="container">
                    <div className="section-title text-center mb-5" data-aos="fade-up" data-aos-duration="1000">
                        <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                            {data?.tagline || 'TESTIMONIALS'}
                        </div>
                        <h2 className="stitle mb-4 text-white testimonial-heading" dangerouslySetInnerHTML={{ __html: data?.heading || 'What Our Clients <span class="theme-clr" style="font-style: normal;">Say About Us</span>' }} />
                        <p className="testimonial-desc mx-auto mb-0">
                            {data?.description || 'Real feedback from founders and teams who trusted Aktivacity with their software, marketing and creative work — and the measurable results we delivered together.'}
                        </p>
                    </div>
                    <div className="row">
                        <div className="col-lg-12 ">
                            <div className="swiper testimonial-slider position-relative" >
                                <Swiper {...swiperOptions} className="swiper-wrapper">
                                    {testimonialData.map((item, index) => (
                                        <SwiperSlide key={index}>
                                            <div className="testimonial-card mt-5">
                                                <div className="card-header d-flex justify-content-between align-items-center mb-4">
                                                    <div className="user-info d-flex align-items-center">
                                                        <div className="user-img">
                                                            <img src={item.image && item.image.asset ? urlForImage(item.image).url() : (item.imageUrl || item.img || "https://i.pravatar.cc/150")} alt={item.name} />
                                                        </div>
                                                    </div>
                                                    <div className="star-rating theme-clr d-flex align-items-center">
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <span className="rating-value">{item.rating || '5.0'}</span>
                                                    </div>
                                                </div>
                                                <div className="card-body">
                                                    <p className="testimonial-text mb-4 text-white opacity-75">
                                                        "{item.text}"
                                                    </p>
                                                </div>
                                                <div className="card-footer border-0 bg-transparent p-0 mt-auto d-flex justify-content-between align-items-end gap-3 w-100">
                                                    <h4 className="user-name text-white mb-0">{item.name}</h4>
                                                    {item.logo && <img src={item.logo} alt={item.source || 'Review platform'} className={`review-logo review-logo-${(item.source || "").toLowerCase()}`} />}
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Custom Navigation */}
                <div className="slider-nav-wrapper d-flex justify-content-center gap-3 mt-5 mb-5">
                    <button className="cmn-prev nav-btn d-center">
                        <i className="fas fa-chevron-left" />
                    </button>
                    <button className="cmn-next nav-btn d-center">
                        <i className="fas fa-chevron-right" />
                    </button>
                </div>
            </section>

            <style jsx>{`
                .testimonial-card {
                    background: #111;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 24px;
                    padding: 30px;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    cursor: pointer;
                }
                
                .testimonial-card:hover {
                    box-shadow: 0 0 20px rgba(233, 254, 73, 0.2);
                    transform: translateY(-5px);
                    border-color: #e9fe49;
                }
                
                .user-img {
                    width: 55px;
                    height: 55px;
                    border-radius: 50%;
                    overflow: hidden;
                    border: 2px solid #e9fe49;
                }
                
                .user-img img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    width: 72px;
                }
                
                :global(.testimonial-heading),
                :global(.testimonial-heading span) {
                    font-weight: 500;
                }

                .testimonial-desc {
                    max-width: 640px;
                    color: rgba(255, 255, 255, 0.65);
                    font-size: 16px;
                    line-height: 1.6;
                }

                .rating-value {
                    margin-left: 8px;
                    font-size: 13px;
                    font-weight: 500;
                }

                .review-logo {
                    height: 24px;
                    width: 90px;
                    object-fit: contain;
                    object-position: right bottom;
                    filter: brightness(0) invert(1);
                    opacity: 0.9;
                    display: block;
                }

                /* Clutch image is a padded square; crop to the wordmark band */
                .review-logo-clutch {
                    object-fit: cover;
                    width: 72px;
                    object-position: center;
                }

                .star-rating i {
                    font-size: 12px;
                    margin-left: 2px;
                }
                
                .testimonial-text {
                    font-style: normal;
                    line-height: 1.5;
                    font-size: 16px;
                    min-height: 100px;
                }
                
                .user-name {
                    font-size: 20px;
                    font-weight: 500 !important;
                    line-height: 1;
                    text-align: left;
                }
                
                .nav-btn {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    border: 1px solid #454750;
                    color: white;
                    background: transparent;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }
                
                .nav-btn:hover {
                    border-color: #e9fe49;
                    color: #e9fe49;
                    background: rgba(233, 254, 73, 0.05);
                }

                @media (max-width: 768px) {
                    .testimonial-card {
                        padding: 20px;
                    }
                    .user-name {
                        font-size: 18px;
                    }
                }
            `}</style>
        </>
    )
}
