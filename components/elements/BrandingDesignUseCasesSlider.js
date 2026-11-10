"use client"
import CaseStackCards from './CaseStackCards'

const slides = [
  {
    category: 'Brand Identity',
    title: 'Brand Identity Creation',
    desc: 'From name and logo design to full visual identity design and style guides.',
    image: '/assets/img/use-cases/brand_identity_1774453581346.png'
  },
  {
    category: 'Startup Branding',
    title: 'Startup Branding Solutions',
    desc: 'Launch-ready startup branding with logos, pitch decks, and website visuals.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'Marketing',
    title: 'Marketing Campaign Visuals',
    desc: 'Cohesive marketing graphics, ad sets, and social media graphics for performance campaigns.',
    image: '/assets/img/use-cases/marketing_campaign_1774453922583.png'
  },
  {
    category: 'Corporate Design',
    title: 'Corporate Rebranding',
    desc: 'Updated brand systems, collateral, and presentation design to modernize established brands.',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop'
  },
  {
    category: 'Packaging',
    title: 'Product Packaging Design',
    desc: 'Strategic packaging design that communicates value and drives purchase decisions.',
    image: '/assets/img/use-cases/packaging_design_1774454131538.png'
  },
  {
    category: 'Motion Graphics',
    title: 'Motion Graphic Storytelling',
    desc: 'Animated explainers and motion graphics that bring your brand story to life.',
    image: '/assets/img/use-cases/motion_graphics_1774454268798.png'
  }
]

// Same scroll-stacking cards as the homepage case studies
export default function BrandingDesignUseCasesSlider({ slides: propSlides }) {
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
