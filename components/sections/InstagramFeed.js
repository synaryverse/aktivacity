'use client'
import { useState, useEffect } from 'react';
import { Autoplay, FreeMode } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

export default function InstagramFeed() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Skeleton Data for smooth loading & fallback
    const dummyItems = [
        { url: '/assets/img/about/about_team_strategy.png', isDummy: true },
        { url: '/assets/img/about/about_creative_workspace.png', isDummy: true },
        { url: '/assets/img/about/about_ai_tech.png', isDummy: true },
        { url: '/assets/img/about/about_data_analytics.png', isDummy: true },
        { url: '/assets/img/about/about_digital_growth.png', isDummy: true },
        { url: '/assets/img/about/about_team_strategy.png', isDummy: true },
    ];

    useEffect(() => {
        const fetchInstagramFeed = async () => {
            try {
                // YEH RAHA URL JO AAPKO REPLACE KARNA HAI
                const beholdUrl = 'https://feeds.behold.so/iufeETuG7P63apV8GYLS';
                
                if (beholdUrl === 'YOUR_BEHOLD_URL_HERE') {
                    setLoading(false);
                    return; // Return if URL is not set
                }

                const response = await fetch(beholdUrl);
                const data = await response.json();
                
                if (data && data.posts && data.posts.length > 0) {
                    // Show every post type (images, carousels, reels). Instagram video files
                    // are signed links that expire, so all posts are shown as images.
                    setPosts(data.posts);
                }
            } catch (error) {
                console.error("Error fetching Instagram data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchInstagramFeed();
    }, []);

    const swiperOptions = {
        modules: [Autoplay, FreeMode],
        spaceBetween: 24,
        speed: 10000,          // Balanced speed for the continuous marquee
        loop: true,
        allowTouchMove: true,
        grabCursor: true,
        freeMode: {
            enabled: true,
            momentum: false,
        },
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        breakpoints: {
            320: { slidesPerView: 1.5 },
            576: { slidesPerView: 2.5 },
            992: { slidesPerView: 3.5 },
            1200: { slidesPerView: 4.2 },
            1400: { slidesPerView: 4.5 },
        },
    };

    // Use fetched posts if available, else skeleton loader dummies
    const baseItems = posts.length > 0 ? posts : dummyItems;
    // Duplicate items to ensure Swiper loop has enough slides to never break
    const itemsToDisplay = [...baseItems, ...baseItems, ...baseItems, ...baseItems];

    return (
        <section className="instagram-feed-section pt-space pb-space bg1-clr overflow-hidden">
            <div className="container mb-xxl-12 mb-xl-10 mb-8">
                <div className="row">
                    <div className="col-lg-12" data-aos="fade-right">
                        <div className="pricing-title">
                            <div className="radius-btn text-uppercase cmn-border d-inline-flex radius100 py-2 px-4 theme-clr gap-3 mb-4">
                                Social
                            </div>
                            <h2 className="stitle white-clr mb-4">
                                Connect on <span className="theme-clr">Our Social</span>
                            </h2>
                            <p className="about-sub mb-0">
                                Behind-the-scenes, recent launches and AI experiments, straight from our Instagram.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="marquee-wrapper" data-aos="fade-up" data-aos-duration={1500}>
                {(!loading || posts.length > 0) && (
                    <Swiper 
                        {...swiperOptions} 
                        className="instagram-marquee-swiper"
                    >
                        {itemsToDisplay.map((item, index) => {
                            const isVideo = item.mediaType === 'VIDEO' || item.isReel;
                            const isAlbum = item.mediaType === 'CAROUSEL_ALBUM';
                            const linkUrl = item.permalink || "https://www.instagram.com/aktivacity/";
                            // Try Behold's hosted copies first, then Instagram's own links,
                            // and finally a local image so a card is never left empty.
                            const fallback = dummyItems[index % dummyItems.length].url;
                            const sources = [
                                item.sizes?.medium?.mediaUrl,
                                item.sizes?.large?.mediaUrl,
                                item.thumbnailUrl,
                                isVideo ? null : item.mediaUrl,
                                item.url,
                                fallback,
                            ].filter(Boolean);

                            return (
                                <SwiperSlide key={`${item.id || 'item'}-${index}`}>
                                    <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="d-block">
                                        <div className="instagram-item position-relative overflow-hidden rounded-4 cursor-pointer"
                                            style={{
                                                aspectRatio: '1/1.25',
                                                background: '#222',
                                                border: '1px solid rgba(255,255,255,0.08)'
                                            }}>
                                            <img
                                                src={sources[0]}
                                                data-src-index="0"
                                                alt={item.prunedCaption || item.caption || "Aktivacity on Instagram"}
                                                className="w-100 h-100"
                                                style={{ objectFit: 'cover', display: 'block' }}
                                                loading="lazy"
                                                referrerPolicy="no-referrer"
                                                onError={(e) => {
                                                    // step to the next source when a link is dead / expired
                                                    const img = e.currentTarget;
                                                    const next = Number(img.dataset.srcIndex || 0) + 1;
                                                    if (next < sources.length) {
                                                        img.dataset.srcIndex = String(next);
                                                        img.src = sources[next];
                                                    }
                                                }}
                                            />
                                            {(isVideo || isAlbum) && (
                                                <span className="insta-badge" aria-hidden="true">
                                                    <i className={isVideo ? 'fas fa-play' : 'far fa-clone'} />
                                                </span>
                                            )}
                                            <span className="insta-hover" aria-hidden="true">
                                                <i className="fab fa-instagram" />
                                            </span>
                                        </div>
                                    </a>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                )}
            </div>

            <style jsx>{`
                :global(.instagram-marquee-swiper .swiper-wrapper) {
                    transition-timing-function: linear;
                }
                .instagram-item img {
                    object-fit: cover !important;
                    width: 100% !important;
                    height: 100% !important;
                    display: block !important;
                    transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .instagram-item:hover img { transform: scale(1.06); }
                .insta-badge {
                    position: absolute; top: 14px; right: 14px;
                    width: 34px; height: 34px; border-radius: 50%;
                    display: flex; align-items: center; justify-content: center;
                    background: rgba(0,0,0,0.55); backdrop-filter: blur(6px);
                    color: #fff; font-size: 12px;
                }
                .insta-hover {
                    position: absolute; inset: 0;
                    display: flex; align-items: center; justify-content: center;
                    background: rgba(0,0,0,0.45); color: #e9fe49; font-size: 34px;
                    opacity: 0; transition: opacity 0.4s ease;
                }
                .instagram-item:hover .insta-hover { opacity: 1; }
            `}</style>
        </section>
    );
}
