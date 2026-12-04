import type { Metadata } from 'next'
import { categories, type Product } from './catalog'

const siteName = 'витаминс.com.ua'
export const siteUrl = new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || siteName}`)
export const absolute = (path: string) => new URL(path, siteUrl).href
const productUrl = (p: Product) => absolute(`/product/${p.id}`)
const photo = (p: Product) => absolute(p.photos?.[0]?.src ?? `/product-${p.id}.webp`)

export function productMetadata(p: Product): Metadata {
  const title = `${p.name}, ${p.strength}, ${p.capsules} капсул | ${siteName}`
  const description = p.description
  const url = productUrl(p)
  const images = [{ url: photo(p), alt: p.name }]
  return { title, description, alternates: { canonical: url },
    openGraph: { type: 'website', title, description, url, siteName, locale: 'uk_UA', images },
    twitter: { card: 'summary_large_image', title, description, images } }
}

export function productSchema(p: Product, page: number) {
  const url = productUrl(p)
  const category = categories.find(c => c.slug === p.category)!
  const reviews = p.publishedReviews ?? []
  const index = (Math.min(page, Math.max(1, Math.ceil(reviews.length / 3))) - 1) * 3
  const crumbs = [['Головна', '/'], ['Каталог', '/catalog'], [category.name, `/catalog/${category.slug}`], [p.name, `/product/${p.id}`]]
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: p.name, inLanguage: 'uk', mainEntity: { '@id': `${url}#product` }, breadcrumb: { '@id': `${url}#breadcrumbs` } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`, itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })) },
    { '@type': 'Product', '@id': `${url}#product`, url, name: p.name, description: p.description, sku: p.id.toUpperCase(), category: category.name, image: photo(p),
      additionalProperty: [['Формат', 'Капсули'], ['В упаковці', `${p.capsules} капсул`], ['На етикетці', p.strength]].map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
      ...(p.liveOffer && { offers: { '@type': 'Offer', price: p.price, priceCurrency: 'UAH', url, availability: `https://schema.org/${p.liveOffer.availability}` } }),
      ...(reviews.length > 0 && { aggregateRating: { '@type': 'AggregateRating', reviewCount: reviews.length, ratingValue: Number((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)) },
        review: reviews.slice(index, index + 3).map(r => ({ '@type': 'Review', author: { '@type': 'Person', name: r.name }, datePublished: r.date, reviewBody: r.text, reviewRating: { '@type': 'Rating', ratingValue: r.rating } })) }) }
  ] }
}
