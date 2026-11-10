// Single source for the service pages and how they are grouped.
// Used by the navbar mega menu (components/layout/Menu.js) and the
// "Services" accordion (components/sections/Service1.js), so both always match.
export const SERVICE_GROUPS = [
    {
        category: "Development",
        match: /develop|software|web|app/i,
        links: [
            { title: "Web Development Services", href: "/services/web-development-services" },
            { title: "Software Development", href: "/services/software-development" },
        ],
    },
    {
        category: "Digital Marketing",
        match: /market|seo|ppc/i,
        links: [
            { title: "Digital Marketing Services", href: "/services/digital-marketing-services" },
            { title: "SEO Services", href: "/services/seo-services" },
        ],
    },
    {
        category: "AI Services",
        match: /\bai\b|film|video|automation/i,
        links: [
            { title: "AI Strategy & Marketing", href: "/services/ai-strategy-marketing" },
            { title: "AI Automation", href: "/services/ai-automation-services" },
            { title: "AI Film Making & Video Production", href: "/services/ai-film-making-video-production" },
        ],
    },
    {
        category: "Creative & Branding",
        match: /brand|design|creative/i,
        links: [
            { title: "Graphic Design & Branding", href: "/services/graphic-design-branding" },
            { title: "UI/UX Design", href: "/services/ui-ux-design" },
        ],
    },
]

// Finds the menu group for a service title such as "AI Services (AI Videos…)" or "Designs & Branding".
// AI is checked first so "AI Strategy & Marketing" is not mistaken for marketing.
export const groupForTitle = (title = '') => {
    const ordered = [SERVICE_GROUPS[2], SERVICE_GROUPS[3], SERVICE_GROUPS[1], SERVICE_GROUPS[0]]
    return ordered.find((g) => g.match.test(title)) || null
}
