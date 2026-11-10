"use client"
import CaseStackCards from './CaseStackCards'

const slides = [
  {
    category: 'E-Commerce Platform',
    title: 'Karachi E-commerce Powerhouse: Scaling to Market Dominance',
    bullets: [
      'Challenge: 7s load times + 42% bounce rate',
      'Solution: Custom website development + website performance optimization',
      'Result: 2.1s load time, 82% conversion lift, 3.4x ROAS'
    ],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2089&auto=format&fit=crop'
  },
  {
    category: 'SaaS Development',
    title: 'Pakistan SaaS Dashboard: Revolutionizing Internal Workflows',
    bullets: [
      'Challenge: Manual processes + poor mobile experience',
      'Solution: Web application development + mobile app development',
      'Result: 67% productivity gain, 95% mobile adoption'
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
  }
]

// Same scroll-stacking cards as the homepage case studies
export default function ShowcaseSlider({ slides: propSlides }) {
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
