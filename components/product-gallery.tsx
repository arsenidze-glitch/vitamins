'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { productGalleryPhotos, type Product } from '@/lib/catalog'
import { ProductPhoto } from './product-card'

export function ProductGallery({ product }: { product: Product }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [index, setIndex] = useState(0)
  const photos = productGalleryPhotos(product)
  const count = photos.length + 1
  const photo = photos[index - 1]
  const move = (delta: number) => setIndex(current => (current + delta + count) % count)

  return <>
    <button ref={trigger} type="button" className="product-gallery-trigger" aria-label={`Відкрити галерею: ${product.name}`} aria-haspopup="dialog" onClick={() => { setIndex(0); dialog.current?.showModal() }}>
      <ProductPhoto product={product} decorative />
      <span className="product-gallery-hint" aria-hidden="true"><Maximize2 size={18} /> Збільшити</span>
    </button>
    <dialog ref={dialog} className="product-gallery-dialog" aria-labelledby="gallery-title" onClose={() => trigger.current?.focus({ preventScroll: true })} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} onKeyDown={event => {
      if (count < 2) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <div className="product-gallery-content">
        <header className="product-gallery-header">
          <h2 id="gallery-title">Галерея: {product.name}</h2>
          <button type="button" className="icon-button" aria-label="Закрити галерею" onClick={() => dialog.current?.close()}><X size={22} /></button>
        </header>
        <div className="product-gallery-stage">
          {photo ? <img src={photo.src} alt={photo.alt} width={600} height={600} /> : <ProductPhoto product={product} />}
        </div>
        {count > 1 && <nav className="product-gallery-controls" aria-label="Фото товару">
          <button type="button" className="icon-button" aria-label="Попереднє фото" onClick={() => move(-1)}><ChevronLeft size={20} /></button>
          <span className="text-center" aria-live="polite">Фото {index + 1} з {count}{photo && 'illustrative' in photo && <small className="block text-sm">Згенерована ілюстрація, не фото товару</small>}</span>
          <button type="button" className="icon-button" aria-label="Наступне фото" onClick={() => move(1)}><ChevronRight size={20} /></button>
        </nav>}
      </div>
    </dialog>
  </>
}
