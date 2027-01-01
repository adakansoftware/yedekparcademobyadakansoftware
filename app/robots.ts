import { site } from '@/lib/site'
import { canIndex } from '@/lib/deployment'
export default function robots() {
  const indexable = canIndex()
  return {
    rules: indexable
      ? { userAgent: '*', allow: '/', disallow: '/api/' }
      : { userAgent: '*', disallow: '/' },
    sitemap: indexable ? site.origin + '/sitemap.xml' : undefined,
  }
}
