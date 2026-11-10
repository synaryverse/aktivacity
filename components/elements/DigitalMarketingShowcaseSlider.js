"use client"
import CaseStackCards from './CaseStackCards'

const slides = [
  {
    category: 'THE CHALLENGE',
    title: 'High Ad Spend, Low ROI & Minimal Organic Presence',
    bullets: [
      'Challenge: High ad spend with low ROI and minimal organic presence'
    ],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'THE SOLUTION',
    title: 'Integrated SEO & Performance Strategy',
    bullets: [
      'Solution: Combined SEO services in Karachi with structured Google Ads management and social remarketing'
    ],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'THE RESULT',
    title: 'Measurable Growth & Scalable ROI',
    bullets: [
      'Result: 210% increase in organic traffic, 3.1x ROAS on paid campaigns, and 74% growth in monthly orders within 6 months'
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  }
]

// Same scroll-stacking cards as the homepage case studies
export default function DigitalMarketingShowcaseSlider({ slides: propSlides }) {
  const items = (propSlides || slides).map((s, i) => ({
    _key: i,
    category: s.category,
    title: s.title,
    desc: s.desc,
    bullets: s.bullets,
    image: s.image,
    link: s.link,
    tags: s.tags,
    icon: s.icon || 'fa-chart-line',
  }))
  return <CaseStackCards items={items} />
}
