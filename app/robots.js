export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/privacy-policy', '/terms-condition'],
    },
    sitemap: 'https://aktivacity.com/sitemap.xml',
  }
}
