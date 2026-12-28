import { site } from '@/lib/site'
export default function robots() {
  return {
    rules: site.indexable
      ? { userAgent: '*', allow: '/', disallow: '/api/' }
      : { userAgent: '*', disallow: '/' },
    sitemap: site.indexable ? site.origin + '/sitemap.xml' : undefined,
  }
}
