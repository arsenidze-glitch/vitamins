'use client'

import { useRef, useState, type FormEvent } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, CirclePlus, Dumbbell, FlaskConical, Heart, Leaf, Menu, Minus, Plus, Search, ShieldCheck, ShoppingBag, Sparkles, Truck, X } from 'lucide-react'

const categories = [
  { name: 'Вітаміни', icon: CirclePlus },
  { name: 'Мінерали', icon: FlaskConical },
  { name: 'Омега та жири', icon: Heart },
  { name: 'Спорт', icon: Dumbbell },
  { name: 'Краса', icon: Sparkles },
  { name: 'Здоров’я', icon: Leaf },
]

const products = [
  { id: 1, name: 'Омега-3', detail: '60 капсул · 1000 мг', price: 649, category: 'Омега та жири', image: '0% 0%', groups: ['Хіти', 'Акції', 'Здоров’я'] },
  { id: 2, name: 'Вітамін D3', detail: '90 капсул · 2000 МО', price: 399, category: 'Вітаміни', image: '100% 0%', groups: ['Хіти', 'Здоров’я'] },
  { id: 3, name: 'Магній гліцинат', detail: '60 капсул · 200 мг', price: 579, category: 'Мінерали', image: '0% 100%', groups: ['Хіти', 'Новинки', 'Спорт'] },
  { id: 4, name: 'Вітамін C', detail: '60 капсул · 500 мг', price: 429, category: 'Вітаміни', image: '100% 100%', groups: ['Хіти', 'Новинки', 'Краса'] },
]

function Wordmark() {
  return <a className="wordmark" href="#top" aria-label="Vitaflux — на головну"><span className="brand-mark"><Leaf size={18} strokeWidth={2.25} /></span>vitaflux<span className="brand-dot">.</span></a>
}

export function Storefront() {
  const [query, setQuery] = useState('')
  const [selection, setSelection] = useState('Хіти')
  const [bag, setBag] = useState<Record<number, number>>({})
  const dialog = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const totalCount = Object.values(bag).reduce((sum, count) => sum + count, 0)
  const total = products.reduce((sum, item) => sum + (bag[item.id] || 0) * item.price, 0)
  const filtered = products.filter(item => query.trim() ? `${item.name} ${item.category} ${item.detail}`.toLocaleLowerCase('uk').includes(query.trim().toLocaleLowerCase('uk')) : selection === 'Усі товари' || item.category === selection || item.groups.includes(selection))

  function choose(name: string) {
    setQuery('')
    setSelection(name)
  }

  function moveToCatalog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'instant' })
    document.getElementById('catalog-title')?.focus({ preventScroll: true })
  }

  function changeQuantity(id: number, delta: number) {
    setBag(current => ({ ...current, [id]: Math.max(0, (current[id] || 0) + delta) }))
  }

  return (
    <div id="top" className="shop font-sans">
      <a href="#main" className="skip-link">До основного вмісту</a>
      <div className="top-strip"><Truck size={15} aria-hidden="true" /><span>Вітаміни та добавки з доставкою по Україні</span></div>
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#categories" className="mobile-menu icon-button" aria-label="До категорій"><Menu size={22} /></a>
          <Wordmark />
          <form className="search" role="search" onSubmit={moveToCatalog}>
            <button type="submit" aria-label="Пошук"><Search size={19} /></button>
            <input ref={search} type="search" aria-label="Пошук товарів" placeholder="Знайти вітаміни, мінерали, добавки…" value={query} onChange={event => setQuery(event.target.value)} />
          </form>
          <div className="header-actions">
            <a className="delivery-link" href="#delivery">Про доставку</a>
            <button className="mobile-search icon-button" aria-label="Пошук товарів" onClick={() => search.current?.focus()}><Search size={21} /></button>
            <button className="bag-button icon-button" aria-label={`Кошик, товарів: ${totalCount}`} onClick={() => dialog.current?.showModal()}><ShoppingBag size={21} /><span>{totalCount}</span></button>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Основна навігація"><div className="shell nav-inner">
          <a className="catalog-link" href="#catalog" onClick={() => choose('Усі товари')}><Menu size={17} /> Каталог <ChevronDown size={14} /></a>
          {categories.slice(0, 5).map(({ name }) => <a href="#catalog" key={name} onClick={() => choose(name)}>{name}</a>)}
          <a href="#catalog" className="nav-offers" onClick={() => choose('Акції')}>Акції <ArrowUpRight size={14} /></a>
        </div></nav>
      </header>
      <main id="main" className="shell">
        <section className="hero" aria-labelledby="hero-heading">
          <Image className="hero-image" src="/vitaflux-hero.webp" alt="" fill preload sizes="(max-width: 768px) 100vw, 1280px" />
          <div className="hero-copy">
            <span className="eyebrow"><Leaf size={15} aria-hidden="true" /> ЩОДЕННА ТУРБОТА ПРО СЕБЕ</span>
            <h1 id="hero-heading">Добре бути<br />в <em>балансі.</em></h1>
            <p>Вітаміни й добавки для вашого ритму життя. Знайдіть те, що підходить саме вам.</p>
            <a className="primary-action" href="#catalog" onClick={() => choose('Усі товари')}>Перейти до каталогу <ArrowRight size={18} /></a>
          </div>
          <a className="hero-index" href="#categories" aria-label="Дивитися категорії"><ArrowDown size={18} /></a>
        </section>
        <section id="categories" className="section" aria-labelledby="categories-title">
          <div className="section-header"><h2 id="categories-title">Категорії</h2><a className="text-link" href="#catalog" onClick={() => choose('Усі товари')}>Весь каталог <ArrowUpRight size={17} /></a></div>
          <div className="category-grid">
            {categories.map(({ name, icon: Icon }) => <a href="#catalog" className="category-tile" key={name} onClick={() => choose(name)}><span className="category-icon"><Icon size={24} strokeWidth={1.65} aria-hidden="true" /></span><span>{name}</span><ArrowUpRight className="tile-arrow" size={15} aria-hidden="true" /></a>)}
          </div>
        </section>
        <section id="catalog" className="section" aria-labelledby="catalog-title">
          <div className="section-header catalog-header"><div><p className="section-kicker">ВІТРИНА VITAFLUX</p><h2 id="catalog-title" tabIndex={-1}>{query.trim() ? 'Результати пошуку' : ['Хіти', 'Новинки', 'Акції'].includes(selection) ? 'Вибір покупців' : selection}</h2></div><div className="filters" role="group" aria-label="Добірки">{['Хіти', 'Новинки', 'Акції'].map(name => <button key={name} aria-pressed={!query.trim() && selection === name} onClick={() => choose(name)}>{name}</button>)}</div></div>
          <p className="sr-only" role="status">Знайдено товарів: {filtered.length}. У кошику: {totalCount}.</p>
          {filtered.length ? <div className="product-grid">{filtered.map(item => <article className="product" key={item.id}>
            <div className="product-image" style={{ backgroundPosition: item.image }} role="img" aria-label={`Упаковка: ${item.name}`}>
              {(item.groups.includes('Акції') || item.groups.includes('Новинки')) && <span className="product-tag">{item.groups.includes('Акції') ? 'Акція' : 'Новинка'}</span>}
            </div>
            <div className="product-info"><h3>{item.name}</h3><p>{item.detail}</p><div className="product-bottom"><strong>{item.price} ₴</strong><button className="icon-button add-button" aria-label={`Додати в кошик: ${item.name}`} onClick={() => changeQuantity(item.id, 1)}><Plus size={20} /></button></div></div>
          </article>)}</div> : <div className="empty-state"><p>Нічого не знайдено. Спробуйте іншу назву.</p><button className="text-link" onClick={() => choose('Усі товари')}>Показати всі товари <ArrowRight size={16} /></button></div>}
        </section>
        <section id="delivery" className="delivery" aria-labelledby="delivery-title"><Truck size={26} /><div><h2 id="delivery-title">Доставка по Україні</h2><p>Це демонстраційна вітрина. Оформлення та доставка замовлень поки не підключені.</p></div><ShieldCheck size={24} aria-hidden="true" /></section>
      </main>
      <footer><div className="shell footer-inner"><Wordmark /><p>Вітаміни та добавки для щоденної турботи.</p><a className="text-link" href="#top">На початок <ArrowUpRight size={16} /></a></div></footer>
      <dialog ref={dialog} className="bag-dialog" aria-labelledby="bag-title" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
        <div className="bag-content"><div className="section-header"><h2 id="bag-title">Кошик</h2><button autoFocus aria-label="Закрити кошик" className="icon-button" onClick={() => dialog.current?.close()}><X size={23} /></button></div>
          {totalCount ? <><ul className="bag-items">{products.filter(item => bag[item.id] > 0).map(item => <li key={item.id}><div><strong>{item.name}</strong><p>{item.price} ₴</p></div><div className="quantity"><button aria-label={`Зменшити кількість: ${item.name}`} className="icon-button" onClick={() => changeQuantity(item.id, -1)}><Minus size={16} /></button><span>{bag[item.id]}</span><button aria-label={`Збільшити кількість: ${item.name}`} className="icon-button" onClick={() => changeQuantity(item.id, 1)}><Plus size={16} /></button></div></li>)}</ul><div className="bag-total"><span>Разом</span><strong>{total.toLocaleString('uk-UA')} ₴</strong></div><p className="bag-note">Демо-кошик. Оформлення та оплата не підключені.</p></> : <p className="bag-note">Кошик поки порожній.</p>}
          <button className="text-link" onClick={() => dialog.current?.close()}><ArrowLeft size={17} /> Продовжити перегляд</button>
        </div>
      </dialog>
    </div>
  )
}
