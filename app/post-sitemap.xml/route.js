import { NextResponse } from 'next/server';
import { blogs } from '@/components/data/blogs';

export async function GET() {
  const baseUrl = 'https://aktivacity.com';
  const currentDate = new Date().toISOString().split('T')[0];
  
  const urls = blogs.map(blog => `
  <url>
    <loc>${baseUrl}${blog.href}</loc>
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
