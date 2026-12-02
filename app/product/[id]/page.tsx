import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Package, ShieldCheck, Truck } from 'lucide-react'
import { categories, details, products } from '@/lib/catalog'
import { ProductCard, ProductPhoto } from '@/components/product-card'
import { ProductPurchase } from '@/components/product-purchase'

type Props = { params: Promise<{ id: string }> }
export function generateStaticParams() { return products.map(({ id }) => ({ id })) }
export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const product = products.find(item => item.id === id)
  return product ? { title: `${product.name} — Vitaflux`, description: product.description } : {}
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = products.find(item => item.id === id)
  if (!product) notFound()
  const category = categories.find(item => item.slug === product.category)
  const related = products.filter(item => item.id !== id && item.category === product.category)
  return <main id="main" className="shell route-main">
    <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span aria-hidden="true">/</span><Link href="/catalog">Каталог</Link><span aria-hidden="true">/</span><Link href={`/catalog/${product.category}`}>{category?.name}</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span></nav>
    <div className="product-detail-grid">
      <header className="product-detail-heading">
        <p className="section-kicker">VITAFLUX / {category?.name}</p>
        <h1>{product.name}</h1>
        <p className="product-spec-line">{details(product)}</p>
      </header>
      <figure className="product-detail-media"><ProductPhoto product={product} /><figcaption className="media-caption"><Package size={18} aria-hidden="true" /> Ілюстрація · маркування умовне</figcaption></figure>
      <div className="product-detail-copy">
        <p className="product-description">{product.description}</p>
        <ProductPurchase product={product} />
        <div className="product-perks"><div><Truck size={20} /> Варіанти доставки по Україні</div><div><ShieldCheck size={20} /> Без оплати в демоверсії</div></div>
        <div className="product-disclosures">
          <details open><summary>Характеристики <ChevronDown size={18} /></summary><dl><div><dt>Формат</dt><dd>Капсули</dd></div><div><dt>В упаковці</dt><dd>{product.capsules} капсул</dd></div><div><dt>На етикетці</dt><dd>{product.strength}</dd></div><div><dt>Артикул</dt><dd className="font-mono">{product.id.toUpperCase()}</dd></div></dl></details>
          <details><summary>Склад і застосування <ChevronDown size={18} /></summary>{product.ingredient && <p><strong>Основний компонент:</strong> {product.ingredient}</p>}<p>Перевіряйте повний склад, алергени та спосіб застосування на упаковці. Харчова добавка не замінює різноманітне харчування.</p></details>
          <details><summary>Доставка й оплата <ChevronDown size={18} /></summary><p>Ви можете переглянути способи доставки під час демооформлення. Оплата та реальні відправлення не підключені.</p></details>
        </div>
      </div>
    </div>
    <section className="section related-section"><div className="section-header"><h2>Також у каталозі</h2><Link className="text-link" href="/catalog">Усі товари <ArrowUpRight size={17} /></Link></div><div className="product-grid related-products">{related.map(item => <ProductCard key={item.id} product={item} />)}</div></section>
  </main>
}
