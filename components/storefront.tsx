'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import { categories, products } from '@/lib/catalog'
import { popularBrands } from '@/lib/storefront-content'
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
          <ul className="hero-services" role="list">
            <li><ShoppingBag size={16} aria-hidden="true" /> Замовлення онлайн</li>
            <li><Truck size={16} aria-hidden="true" /> Новою поштою по Україні</li>
          </ul>
        </div>
        <div className="hero-media"><Image className="hero-image" src="/vitamins-hero-branded.webp" alt="" fill preload sizes="(max-width: 740px) 100vw, (max-width: 1376px) 56vw, 740px" /></div>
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
      <section id="brands" className="section" aria-labelledby="brands-title">
        <div className="section-header"><h2 id="brands-title">Популярні бренди</h2></div>
        <ul className="brand-links" role="list">
          {popularBrands.map(({ slug, name }) => <li key={slug}><Link className="text-link" href={`/brands/${slug}`}>{name}</Link></li>)}
        </ul>
        <p className="brand-note">Бренди наведені для прикладу.</p>
      </section>
      <section id="about" className="section about-shop" aria-labelledby="about-title">
        <div className="section-header"><h2 id="about-title">Про магазин</h2></div>
        <div className="about-copy">
          <p>витаминс.com.ua — магазин вітамінів, мінералів і харчових добавок. У каталозі можна порівняти склад, дозування та розмір упаковки, перш ніж зробити вибір.</p>
          <p>Якщо ви шукаєте конкретний товар, скористайтеся пошуком. А щоб переглянути асортимент, відкрийте потрібну категорію або добірку бренду.</p>
        </div>
      </section>
      <section id="delivery" className="delivery" aria-labelledby="delivery-title"><Truck size={26} aria-hidden="true" /><div><h2 id="delivery-title">Оплата й доставка</h2><p>У демоверсії можна переглянути варіанти доставки по Україні. Оплата та реальні відправлення ще не підключені.</p></div><ShieldCheck size={24} aria-hidden="true" /></section>
    </main>
  )
}
