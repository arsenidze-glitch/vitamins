'use client'

import Link from 'next/link'
import { useState, type FormEvent, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, PackageCheck, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { details, money } from '@/lib/catalog'
import { useCart } from './cart-context'
import { ProductPhoto } from './product-card'
import { Quantity } from './product-purchase'

function OrderPage({ checkout = false, title, children }: { checkout?: boolean; title: string; children: ReactNode }) {
  return <main id="main" className="shell route-main">
    <nav className="breadcrumbs" aria-label="Хлібні крихти"><Link href="/">Головна</Link><span aria-hidden="true">/</span>{checkout && <><Link href="/cart">Кошик</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{checkout ? 'Оформлення' : 'Кошик'}</span></nav>
    <div className="route-heading"><p className="section-kicker">VITAFLUX / {checkout ? 'КРОК 2 З 2' : 'КРОК 1 З 2'}</p><h1>{title}</h1></div>
    {children}
  </main>
}

function EmptyCart() {
  return <div className="shop-panel order-empty"><span className="category-icon"><ShoppingBag size={22} /></span><h2>Ваш кошик порожній</h2><p>Додайте товари з каталогу, щоб перейти до оформлення.</p><Link className="primary-action" href="/catalog">Перейти до каталогу <ArrowRight size={18} /></Link></div>
}

function Summary({ shipping, children }: { shipping?: number; children: ReactNode }) {
  const { count, subtotal } = useCart()
  return <aside className="shop-panel order-summary" aria-label="Підсумок замовлення">
    <h2>Підсумок</h2>
    <dl><div><dt>Товари · {count} шт.</dt><dd>{money(subtotal)}</dd></div><div><dt>Доставка</dt><dd>{shipping === undefined ? 'Під час оформлення' : money(shipping)}</dd></div><div className="summary-total"><dt>{shipping === undefined ? 'Проміжний підсумок' : 'Разом'}</dt><dd>{money(subtotal + (shipping ?? 0))}</dd></div></dl>
    {children}
  </aside>
}

export function CartPageContent() {
  const { lines, count, change, remove } = useCart()
  return <OrderPage title="Кошик">{count ? <div className="route-columns order-columns">
    <section className="shop-panel cart-panel" aria-label="Товари в кошику"><h2>Ваші товари</h2><ul>{lines.map(({ product, quantity }) => <li className="cart-row" key={product.id}>
      <Link href={`/product/${product.id}`} className="cart-thumbnail" aria-label={`Переглянути товар: ${product.name}`}><ProductPhoto product={product} /></Link>
      <div className="cart-item-info"><h3><Link href={`/product/${product.id}`}>{product.name}</Link></h3><p>{details(product)}</p><p>{money(product.price)} за упаковку</p></div>
      <Quantity value={quantity} label={product.name} decrement={() => change(product.id, -1)} increment={() => change(product.id, 1)} />
      <strong className="cart-line-total">{money(product.price * quantity)}</strong><button type="button" className="icon-button cart-remove" aria-label={`Видалити: ${product.name}`} onClick={() => remove(product.id)}><Trash2 size={18} /></button>
    </li>)}</ul><Link href="/catalog" className="text-link"><ArrowLeft size={17} /> Продовжити покупки</Link></section>
    <Summary><Link className="primary-action" href="/checkout">Перейти до оформлення <ArrowRight size={18} /></Link><p className="summary-note"><Truck size={17} /> Демо: оплата не стягується.</p></Summary>
  </div> : <EmptyCart />}</OrderPage>
}

const deliveryOptions = {
  branch: { label: 'Нова пошта · відділення', price: 70, field: 'Номер відділення', placeholder: 'Наприклад, 12' },
  courier: { label: 'Нова пошта · кур’єр', price: 110, field: 'Адреса доставки', placeholder: 'Наприклад, вул. Прикладна, 1' },
}

type Receipt = { total: number; count: number; delivery: string }

export function CheckoutPageContent() {
  const { lines, count, subtotal } = useCart()
  const [delivery, setDelivery] = useState<keyof typeof deliveryOptions>('branch')
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const method = deliveryOptions[delivery]
  function reviewOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (count) setReceipt({ total: subtotal + method.price, count, delivery: method.label })
  }
  if (receipt) return <OrderPage checkout title="Демооформлення завершено"><section className="shop-panel order-empty" aria-label="Результат оформлення" tabIndex={-1} ref={node => node?.focus()}><span className="category-icon"><CheckCircle2 size={26} /></span><h2>Підсумок перевірено</h2><p>Демонстраційний сценарій завершено. Замовлення не створено, дані не надіслано, оплату не стягнуто. Товари залишилися в кошику.</p><p><strong>{receipt.count} шт. · {money(receipt.total)}</strong> · {receipt.delivery}</p><Link className="primary-action" href="/cart">Повернутися до кошика <ArrowRight size={18} /></Link></section></OrderPage>
  return <OrderPage checkout title="Оформлення замовлення">{count ? <div className="route-columns order-columns">
    <form id="checkout-form" className="checkout-form" onSubmit={reviewOrder} autoComplete="off">
      <p className="checkout-notice"><PackageCheck size={20} /> Це демоверсія. Використовуйте вигадані дані — вони не надсилаються і не зберігаються.</p>
      <fieldset className="shop-panel"><legend>Контактні дані</legend><div className="checkout-fields">
        <label className="shop-field">Ім’я та прізвище<input type="text" required maxLength={100} placeholder="Олена Приклад" /></label>
        <label className="shop-field">Телефон<input type="tel" required pattern="[+]380[0-9]{9}" title="Формат: +380 і дев’ять цифр без пробілів" placeholder="+380000000000" /></label>
        <label className="shop-field">Електронна пошта (необов’язково)<input type="email" maxLength={254} placeholder="name@example.com" /></label>
      </div></fieldset>
      <fieldset className="shop-panel"><legend>Доставка</legend><div className="checkout-fields">
        <label className="shop-field">Спосіб доставки<select value={delivery} onChange={event => setDelivery(event.target.value === 'courier' ? 'courier' : 'branch')}><option value="branch">Нова пошта · відділення — 70 ₴</option><option value="courier">Нова пошта · кур’єр — 110 ₴</option></select></label>
        <label className="shop-field">Місто<input required maxLength={100} placeholder="Київ" /></label>
        <label className="shop-field">{method.field}<input key={delivery} required maxLength={150} placeholder={method.placeholder} /></label>
      </div></fieldset>
      <fieldset className="shop-panel"><legend>Оплата</legend><p>Для демонстрації обрано оплату при отриманні. Платіжні дані не потрібні.</p></fieldset>
    </form>
    <div className="checkout-side"><Summary shipping={method.price}><button form="checkout-form" className="primary-action" type="submit">Завершити демооформлення <ArrowRight size={18} /></button><p className="summary-note">Вартість доставки наведено для прикладу.</p></Summary><section className="shop-panel checkout-items"><h2>У замовленні</h2><ul>{lines.map(({ product, quantity }) => <li key={product.id}><Link href={`/product/${product.id}`}>{product.name} · {quantity} шт.</Link><strong>{money(product.price * quantity)}</strong></li>)}</ul><Link href="/cart" className="text-link"><ArrowLeft size={17} /> Змінити кошик</Link></section></div>
  </div> : <EmptyCart />}</OrderPage>
}
