import { NextResponse } from 'next/server';

export function middleware(req) {
  const url = req.nextUrl;
  const path = url.pathname;
  
  // 410 Redirects
  const gonePaths = [
    '/assets/img/fallback-bg.jpg',
    '/news-details',
    '/assets/img/team/sibghat.png'
  ];
  
  if (gonePaths.includes(path)) {
    return new NextResponse(null, { status: 410 });
  }
  
  // Enforce Non-WWW
  const hostname = req.headers.get('host');
  if (hostname && hostname.startsWith('www.')) {
    const newHostname = hostname.replace('www.', '');
    const newUrl = new URL(url);
    newUrl.hostname = newHostname;
    return NextResponse.redirect(newUrl, 301);
  }

  return NextResponse.next();
}
