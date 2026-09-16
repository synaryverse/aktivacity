import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = 'https://aktivacity.com';
  const currentDate = new Date().toISOString().split('T')[0];
  
  const pages = [
    '/',
    '/about',
    '/blog',
    '/portfolio',
    '/services',
    '/contact'
  ];

  const urls = pages.map(page => `
  <url>
    <loc>${baseUrl}${page}</loc>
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
