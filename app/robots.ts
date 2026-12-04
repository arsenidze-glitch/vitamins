import type { MetadataRoute } from 'next'
import { absolute } from '@/lib/product-seo'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/cart', '/checkout', '/login'] }, sitemap: absolute('/sitemap.xml') }
}
