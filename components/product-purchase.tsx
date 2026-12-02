'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import { money, type Product } from '@/lib/catalog'
import { MAX_QUANTITY, useCart } from './cart-context'

export function Quantity({ value, min = 1, max = MAX_QUANTITY, decrement, increment, label }: { value: number; min?: number; max?: number; decrement: () => void; increment: () => void; label: string }) {
  return <div className="quantity quantity-control" role="group" aria-label={`Кількість: ${label}`}>
    <button type="button" className="icon-button" aria-label={`Зменшити кількість: ${label}`} disabled={value <= min} onClick={decrement}><Minus size={16} /></button>
    <span aria-live="polite">{value}</span>
    <button type="button" className="icon-button" aria-label={`Збільшити кількість: ${label}`} disabled={value >= max} onClick={increment}><Plus size={16} /></button>
  </div>
}

export function ProductPurchase({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const { change, lines } = useCart()
  const inCart = lines.find(line => line.product.id === product.id)?.quantity ?? 0
  const remaining = MAX_QUANTITY - inCart
  const selected = Math.max(1, Math.min(quantity, remaining))
  return <div className="purchase-block">
    <p className="purchase-price">{money(product.price)} <span>за упаковку</span></p>
    <div className="purchase-actions">
      <Quantity value={selected} max={remaining} label={product.name} decrement={() => setQuantity(selected - 1)} increment={() => setQuantity(selected + 1)} />
      <button className="primary-action" type="button" disabled={!remaining} onClick={() => { change(product.id, selected); setQuantity(1) }}><ShoppingBag size={19} /> Додати в кошик</button>
    </div>
    <div className="purchase-status" role="status">{inCart > 0 && <Link className="text-link" href="/cart">У кошику: {inCart} шт. · Переглянути кошик</Link>}{!remaining && <p>Досягнуто ліміту на цей товар.</p>}</div>
  </div>
}
