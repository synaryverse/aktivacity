"use client"
import CaseStackCards from './CaseStackCards'

const slides = [
  {
    category: 'Fintech SaaS',
    title: 'Pakistan Fintech SaaS: Automating Credit Approvals',
    bullets: [
      'Challenge: Manual loan processing + data silos',
      'Solution: Custom CRM software development + API integration services',
      'Result: 67% faster loan approvals, 82% data accuracy improvement'
    ],
    image: '/assets/img/software-development/fintech-saas-dashboard.png'
  },
  {
    category: 'Enterprise Solution',
    title: 'Karachi Manufacturing ERP: Scaling Operations',
    bullets: [
      'Challenge: Legacy systems + reporting delays',
      'Solution: Enterprise software development migration + Custom Dashboard',
      'Result: 45% operational efficiency gain, real-time analytics'
    ],
    image: '/assets/img/software-development/manufacturing-erp-dashboard.png'
  }
]

// Same scroll-stacking cards as the homepage case studies
export default function SoftwareShowcaseSlider({ slides: propSlides }) {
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
