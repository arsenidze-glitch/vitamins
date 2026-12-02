'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { productPacks, products, type Product } from '@/lib/catalog'

type Line = { id: string; product: Product; quantity: number; demo: boolean }
type Cart = { lines: Line[]; count: number; subtotal: number; change: (id: string, delta: number) => void; remove: (id: string) => void }
const CartContext = createContext<Cart | null>(null)
export const MAX_QUANTITY = 20

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const lines = products.flatMap(product => productPacks(product).flatMap(pack => quantities[pack.id] ? [{ id: pack.id, product: { ...product, capsules: pack.capsules, price: pack.price }, quantity: quantities[pack.id], demo: pack.demo }] : []))
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0)
  const change = (id: string, delta: number) => setQuantities(current => ({ ...current, [id]: Math.min(MAX_QUANTITY, Math.max(0, (current[id] ?? 0) + delta)) }))
  const remove = (id: string) => setQuantities(current => ({ ...current, [id]: 0 }))
  return <CartContext.Provider value={{ lines, count, subtotal, change, remove }}>{children}</CartContext.Provider>
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('CartProvider is required')
  return cart
}
