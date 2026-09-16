import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = 'https://aktivacity.com';
  const currentDate = new Date().toISOString().split('T')[0];
  
  const services = [
    '/services',
    '/services/ai-automation-services',
    '/services/ai-film-making-video-production',
    '/services/ai-strategy-marketing',
    '/services/digital-marketing-services',
    '/services/graphic-design-branding',
    '/services/seo-services',
    '/services/software-development',
    '/services/ui-ux-design',
    '/services/web-development-services'
  ];

  const urls = services.map(service => `
  <url>
    <loc>${baseUrl}${service}</loc>
    <lastmod>${currentDate}</lastmod>
  </url>`).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
