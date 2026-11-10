"use client"
import CaseStackCards from './CaseStackCards'

const slides = [
  {
    category: 'Fintech App',
    title: 'Karachi Fintech App: UX Results That Drive Growth',
    bullets: [
      'Challenge: 71% drop-off in onboarding',
      'Solution: Mobile UI UX design + simplified flows',
      'Result: 92% completion rate, 3.8x faster onboarding'
    ],
    image: '/assets/img/ui-ux-design/fintech-app-ux.png'
  },
  {
    category: 'E-commerce Redesign',
    title: 'Pakistan E-commerce: UX Results That Drive Growth',
    bullets: [
      'Challenge: 43% cart abandonment',
      'Solution: Website redesign + checkout optimization',
      'Result: 68% conversion lift, 247% engagement growth'
    ],
    image: '/assets/img/ui-ux-design/ecommerce-redesign-ux.png'
  }
]

// Same scroll-stacking cards as the homepage case studies
export default function UiUxShowcaseSlider({ slides: propSlides }) {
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
