'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, ShieldCheck, Truck } from 'lucide-react'
import { categories, products } from '@/lib/catalog'
import { ProductCard } from './product-card'

export function Storefront() {
  const [selection, setSelection] = useState('Хіти')
  const filtered = products.filter(item => item.groups.includes(selection))
  return (
    <main id="main" className="shell">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <span className="eyebrow"><Leaf size={15} aria-hidden="true" /> витаминс.com.ua</span>
          <h1 id="hero-heading">Вітаміни<br />на щодень.</h1>
          <p>Вітаміни, мінерали й добавки для вашого ритму життя.</p>
          <Link className="primary-action" href="/catalog">Перейти до каталогу <ArrowRight size={18} /></Link>
        </div>
        <div className="hero-media"><Image className="hero-image" src="/vitamins-hero.webp" alt="" fill preload sizes="(max-width: 740px) 100vw, (max-width: 1376px) 56vw, 740px" /></div>
        <a className="hero-index" href="#categories" aria-label="Дивитися категорії"><ArrowDown size={18} /></a>
      </section>
      <section id="categories" className="section" aria-labelledby="categories-title">
        <div className="section-header"><h2 id="categories-title">Категорії</h2><Link className="text-link" href="/catalog">Весь каталог <ArrowUpRight size={17} /></Link></div>
        <div className="category-grid">
          {categories.map(({ slug, name, icon: Icon }) => <Link href={`/catalog/${slug}`} className="category-tile" key={slug}><span className="category-icon"><Icon size={24} strokeWidth={1.65} aria-hidden="true" /></span><span>{name}</span><ArrowUpRight className="tile-arrow" size={15} aria-hidden="true" /></Link>)}
        </div>
      </section>
      <section id="catalog" className="section" aria-labelledby="catalog-title">
        <div className="section-header catalog-header"><div><p className="section-kicker">ДОБІРКА З КАТАЛОГУ</p><h2 id="catalog-title">Вибір покупців</h2></div><div className="filters" role="group" aria-label="Добірки">{['Хіти', 'Новинки', 'Акції'].map(name => <button key={name} aria-pressed={selection === name} onClick={() => setSelection(name)}>{name}</button>)}</div></div>
        <div className="product-grid">{filtered.map(item => <ProductCard key={item.id} product={item} />)}</div>
      </section>
      <section id="delivery" className="delivery" aria-labelledby="delivery-title"><Truck size={26} /><div><h2 id="delivery-title">Доставка по Україні</h2><p>У демоверсії можна переглянути варіанти доставки. Реальні відправлення ще не підключені.</p></div><ShieldCheck size={24} aria-hidden="true" /></section>
    </main>
  )
}
