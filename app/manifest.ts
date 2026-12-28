import { site } from '@/lib/site'
export default function manifest() {
  return {
    name: site.name,
    short_name: site.name,
    start_url: '/',
    theme_color: '#111214',
    lang: 'tr',
    icons: [{ src: site.logo, sizes: 'any', type: 'image/svg+xml' }],
  }
}
