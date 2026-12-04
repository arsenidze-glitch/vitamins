import type { MetadataRoute } from 'next'
import { categories, products } from '@/lib/catalog'
import { absolute } from '@/lib/product-seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/catalog', ...categories.map(c => `/catalog/${c.slug}`), ...products.map(p => `/product/${p.id}`)].map(path => ({ url: absolute(path) }))
}
