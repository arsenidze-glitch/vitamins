'use client'

import Link from 'next/link'
import { Check, Plus } from 'lucide-react'
import { details, money, type Product } from '@/lib/catalog'
import { MAX_QUANTITY, useCart } from './cart-context'

export function ProductPhoto({ product, className = '' }: { product: Product; className?: string }) {
  return <div className={`product-image ${className}`} style={{ backgroundPosition: product.image }} role="img" aria-label={`Упаковка: ${product.name}`} />
}

export function ProductCard({ product }: { product: Product }) {
  const { change, lines } = useCart()
  const quantity = lines.find(line => line.product.id === product.id)?.quantity ?? 0
  const tag = product.groups.includes('Акції') ? 'Акція' : product.groups.includes('Новинки') ? 'Новинка' : null
  const href = `/product/${product.id}`
  return <article className="product">
    <Link href={href} className="product-visual" aria-label={`Переглянути товар: ${product.name}`}><ProductPhoto product={product} />{tag && <span className="product-tag">{tag}</span>}</Link>
    <div className="product-info"><h3><Link href={href}>{product.name}</Link></h3><p>{details(product)}</p>
      <div className="product-bottom"><strong>{money(product.price)}</strong><button type="button" className="icon-button add-button" disabled={quantity === MAX_QUANTITY} aria-label={`Додати в кошик: ${product.name}`} onClick={() => change(product.id, 1)}>{quantity ? <><Check size={17} /><span>{quantity}</span></> : <Plus size={20} />}</button></div>
      <span className="sr-only" role="status">{quantity > 0 ? `У кошику: ${product.name}, ${quantity} шт.` : ''}</span>
    </div>
  </article>
}
