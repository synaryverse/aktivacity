"use client"
import CaseStackCards from './CaseStackCards'

const slides = [
  {
    category: 'E-COMMERCE',
    title: 'Predictive AI for Revenue Optimization',
    desc: 'We analyzed 2 years of customer data for a major retailer to predict high-value segments, resulting in a 35% increase in repeat purchases through automated, personalized AI marketing strategies.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'FINTECH',
    title: 'AI Adoption Roadmap for Financial Services',
    desc: 'Developed a comprehensive AI strategy for a fintech firm, identifying high-impact use cases in lead scoring and risk assessment, reducing manual processing time by 60%.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'REAL ESTATE',
    title: 'Intelligent Market Analysis & Lead Gen',
    desc: 'Implemented a predictive demand model for a Karachi real estate agency, allowing them to target high-intent buyers with AI-optimized ad campaigns, lowering CPA by 40%.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop'
  },
  {
    category: 'SAAS',
    title: 'Global Expansion via AI Localization',
    desc: 'Consulted for a B2B SaaS company on using generative AI for multi-market content strategy, achieving 4x faster market entry across 5 different regions.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop'
  }
]

// Same scroll-stacking cards as the homepage case studies
export default function AiStrategyCaseSlider({ slides: propSlides }) {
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
