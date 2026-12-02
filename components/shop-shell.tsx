'use client'

import { useRef, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowUpRight, Leaf, Menu, Search, ShoppingBag, Truck, UserRound } from 'lucide-react'
import { categories } from '@/lib/catalog'
import { footerLinks } from '@/lib/storefront-content'
import { useCart } from './cart-context'
import { CartFeedback } from './cart-feedback'

function Wordmark() {
  return <Link className="wordmark" href="/" aria-label="витаминс.com.ua — на головну"><span className="brand-mark"><Leaf size={18} strokeWidth={2.25} aria-hidden="true" /></span><span className="brand-name">витаминс<span className="brand-domain">.com.ua</span></span></Link>
}

export function ShopShell({ children }: { children: ReactNode }) {
  const { count } = useCart()
  const router = useRouter()
  const search = useRef<HTMLInputElement>(null)
  function searchCatalog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = search.current?.value.trim()
    router.push(query ? `/catalog?q=${encodeURIComponent(query)}` : '/catalog')
  }
  return (
    <div id="top" className="shop shop-frame font-sans">
      <a href="#main" className="skip-link">До основного вмісту</a>
      <div className="top-strip"><Truck size={15} aria-hidden="true" /><span>Вітаміни та добавки з доставкою по Україні</span></div>
      <header className="site-header">
        <div className="shell header-inner">
          <Link href="/catalog" className="mobile-menu icon-button" aria-label="Перейти до каталогу"><Menu size={22} /></Link>
          <Wordmark />
          <form className="search" role="search" onSubmit={searchCatalog}>
            <button type="submit" aria-label="Пошук"><Search size={19} /></button>
            <input ref={search} type="search" aria-label="Пошук товарів" placeholder="Знайти вітаміни, мінерали, добавки…" maxLength={100} />
          </form>
          <div className="header-actions">
            <Link className="delivery-link" href="/#delivery">Про доставку</Link>
            <Link href="/login" className="icon-button" aria-label="Особистий кабінет"><UserRound size={21} /></Link>
            <Link href="/cart" data-cart-target className="bag-button icon-button" aria-label={`Кошик, товарів: ${count}`}><ShoppingBag size={21} /><span>{count}</span></Link>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Основна навігація"><div className="shell nav-inner">
          <Link className="catalog-link" href="/catalog"><Menu size={17} /> Каталог</Link>
          {categories.map(({ slug, name }) => <Link href={`/catalog/${slug}`} key={slug}>{name}</Link>)}
          <Link href="/catalog?offer=1" className="nav-offers">Акції <ArrowUpRight size={14} /></Link>
        </div></nav>
      </header>
      {children}
      <CartFeedback />
      <footer>
        <div className="shell footer-inner">
          <div className="footer-brand"><Wordmark /><p>Вітаміни та добавки для щоденної турботи.</p></div>
          <nav aria-label="Меню в підвалі">
            <ul className="footer-links" role="list">
              {footerLinks.map(({ label, href }) => <li key={href}><Link className="text-link" href={href}>{label}</Link></li>)}
            </ul>
          </nav>
          <a className="text-link" href="#top">На початок <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  )
}
