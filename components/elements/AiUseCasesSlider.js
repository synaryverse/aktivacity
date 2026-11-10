"use client"
import CaseStackCards from './CaseStackCards'

const slides = [
  {
    category: 'Marketing',
    title: 'Marketing & Campaign Automation',
    desc: 'Automated campaign automation, content automation, follow-ups, and lead generation automation for always-on marketing.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
  },
  {
    category: 'Customer Support',
    title: 'Customer Support Automation with AI Chatbots',
    desc: 'AI chatbots and intelligent virtual assistants handle FAQs, order status, and support triage before human escalation.',
    image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'Sales',
    title: 'Sales & CRM Automation',
    desc: 'Lead scoring, routing, follow-up reminders, and pipeline updates using AI business automation and CRM integration.',
    image: 'https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'Operations',
    title: 'Operational & Back-Office Automation',
    desc: 'Invoicing support, data entry, report generation, and admin tasks are powered by RPA and workflow orchestration.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'Content',
    title: 'YouTube & Content Automation Systems',
    desc: 'YouTube automation AI workflows for content scheduling, metadata optimization, and performance tracking.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2074&auto=format&fit=crop'
  }
]

// Pick an icon for the image chip from the category name
const ICONS = [
  [/market|campaign|social/i, 'fa-bullhorn'],
  [/support|chat/i, 'fa-comments'],
  [/sales|crm/i, 'fa-chart-line'],
  [/operat|back.?office/i, 'fa-gears'],
  [/content|youtube/i, 'fa-play'],
  [/commercial|ad/i, 'fa-film'],
  [/music|video/i, 'fa-video'],
  [/brand/i, 'fa-gem'],
]
const iconFor = (cat = '') => (ICONS.find(([re]) => re.test(cat)) || [null, 'fa-wand-magic-sparkles'])[1]

// Same scroll-stacking cards as the homepage case studies
export default function AiUseCasesSlider({ slides: propSlides }) {
  const items = (propSlides || slides).map((s, i) => ({
    _key: i,
    category: s.category,
    title: s.title,
    desc: s.desc,
    image: s.image,
    link: s.link,
    tags: s.tags,
    icon: s.icon || iconFor(s.category),
  }))
  return <CaseStackCards items={items} />
}
