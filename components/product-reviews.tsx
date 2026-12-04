'use client'

import { createContext, useContext, useState, type FormEvent, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, MessageSquare, Star } from 'lucide-react'

const pageSize = 3
type Review = { id: string; name: string; rating: number; date: string; text: string }

const demoReviews: Review[] = [
  { id: 'demo-1', name: 'Олена М.', rating: 5, date: '2026-11-26', text: 'Зручно, що в картці одразу видно кількість капсул. Легко порівняти з іншою упаковкою.' },
  { id: 'demo-2', name: 'Андрій К.', rating: 4, date: '2026-11-21', text: 'Хотілося б побачити більшим шрифтом склад на звороті упаковки.' },
  { id: 'demo-3', name: 'Ірина С.', rating: 5, date: '2026-11-18', text: 'Сподобалося, що фото та характеристики зібрані на одній сторінці.' },
  { id: 'demo-4', name: 'Максим П.', rating: 3, date: '2026-11-12', text: 'Було б корисно додати фото капсули, щоб оцінити її розмір.' },
  { id: 'demo-5', name: 'Наталія В.', rating: 4, date: '2026-11-08', text: 'Порівнювати формати упаковки зручно, але хотілося б бачити більше фото.' },
  { id: 'demo-6', name: 'Марія Л.', rating: 5, date: '2026-11-03', text: 'У картці легко знайти об’єм упаковки та перейти до схожих варіантів.' },
  { id: 'demo-7', name: 'Олексій Д.', rating: 4, date: '2026-10-30', text: 'Хотілося б окремим рядком побачити умови зберігання з етикетки.' },
]

const reviewDateFormat = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'long', timeZone: 'UTC' })
const reviewScoreFormat = new Intl.NumberFormat('uk-UA', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const ReviewsContext = createContext<{ reviews: Review[]; isPublished: boolean; addReview: (review: Review) => void } | null>(null)

export function ProductReviewProvider({ productId, published, children }: { productId: string; published?: Review[]; children: ReactNode }) {
  const [reviews, setReviews] = useState(() => productId === 'omega-3' ? demoReviews : [])

  return <ReviewsContext.Provider value={{ reviews: published ?? reviews, isPublished: published !== undefined, addReview: review => setReviews(current => [review, ...current]) }}>
    {children}
  </ReviewsContext.Provider>
}

function useProductReviews() {
  const context = useContext(ReviewsContext)
  if (!context) throw new Error('Product review components require ProductReviewProvider')
  return context
}

export function ProductRating() {
  const { reviews, isPublished } = useProductReviews()
  const total = reviews.length
  const average = total ? reviews.reduce((sum, review) => sum + review.rating, 0) / total : 0

  return <a href="#reviews" className="product-rating-link" aria-live="polite">
    <Star size={16} fill={total ? 'currentColor' : 'none'} aria-hidden="true" />
    {total ? <><strong>{reviewScoreFormat.format(average)} з 5</strong><span>· {isPublished ? 'Оцінок' : 'Демооцінок'}: {total}</span></> : <span>Поки без оцінок</span>}
  </a>
}

function ReviewForm({ onAdd }: { onAdd: (review: Review) => void }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState('')
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (name.trim().length < 2 || text.trim().length < 10 || !/^[1-5]$/.test(rating)) {
      setStatus('Вкажіть ім’я (від 2 символів), оцінку та відгук (від 10 символів).')
      return
    }
    onAdd({ id: crypto.randomUUID(), name: name.trim(), rating: Number(rating), date: new Date().toISOString(), text: text.trim() })
    setName('')
    setRating('')
    setText('')
    setStatus('Відгук додано на цій сторінці. Він не опублікований.')
  }

  return (
    <form className="product-review-form" onSubmit={submit} aria-labelledby="review-form-title" aria-describedby="review-form-note">
      <h3 id="review-form-title">Залишити відгук</h3>
      <p id="review-form-note" className="field-hint">Демо: відгук видно лише на цій сторінці до її оновлення. Він не надсилається.</p>
      <label className="shop-field">Ваше ім’я
        <input required minLength={2} maxLength={60} autoComplete="nickname" value={name} onChange={event => setName(event.target.value)} />
      </label>
      <label className="shop-field">Оцінка
        <select required value={rating} onChange={event => setRating(event.target.value)}>
          <option value="" disabled>Оберіть оцінку</option>
          {[5, 4, 3, 2, 1].map(value => <option key={value} value={value}>{value} з 5</option>)}
        </select>
      </label>
      <label className="shop-field">Ваш відгук
        <textarea required minLength={10} maxLength={1000} rows={4} value={text} onChange={event => setText(event.target.value)} />
      </label>
      <button type="submit" className="primary-action">Додати демовідгук</button>
      <p role="status" className="field-hint" hidden={!status}>{status}</p>
    </form>
  )
}

export function ProductReviews({ initialPage }: { initialPage: number }) {
  const { reviews, addReview, isPublished } = useProductReviews()
  const [page, setPage] = useState(initialPage)
  const totalPages = Math.max(1, Math.ceil(reviews.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const offset = (currentPage - 1) * pageSize

  return (
    <section id="reviews" className="section product-section" aria-labelledby="reviews-title">
      <header className="section-header"><h2 id="reviews-title">Відгуки та коментарі</h2></header>
      <div className="product-review-layout">
        <div className="product-review-results">
          {reviews.length === 0 ? (
            <div className="product-review-empty">
              <MessageSquare size={22} aria-hidden="true" />
              <p><strong>Поки немає відгуків про цей товар.</strong></p>
            </div>
          ) : (
            <>
              <p id="demo-review-note" className="product-review-toolbar">{isPublished ? 'Опубліковані відгуки про товар.' : 'Демонстраційні відгуки, не оцінки покупців.'}</p>
              <ul className="product-review-list" aria-describedby="demo-review-note">
                {reviews.slice(offset, offset + pageSize).map(review => (
                  <li key={review.id}>
                    <div className="product-review-meta">
                      <div className="product-review-author">
                        <strong>{review.name}</strong>
                        <time dateTime={review.date}>{reviewDateFormat.format(new Date(review.date))}</time>
                      </div>
                      <span className="product-review-stars" role="img" aria-label={`Оцінка ${review.rating} з 5`}>
                        {[1, 2, 3, 4, 5].map(value => <Star key={value} size={16} fill={value <= review.rating ? 'currentColor' : 'none'} aria-hidden="true" />)}
                      </span>
                    </div>
                    <p>{review.text}</p>
                  </li>
                ))}
              </ul>
              {totalPages > 1 && (
                <nav className="product-review-pagination" aria-label="Сторінки відгуків">
                  <button type="button" aria-disabled={currentPage <= 1} onClick={() => currentPage > 1 && setPage(currentPage - 1)} aria-label="Попередня сторінка відгуків"><ChevronLeft size={18} aria-hidden="true" /></button>
                  <span aria-live="polite">Сторінка {currentPage} з {totalPages}</span>
                  <button type="button" aria-disabled={currentPage >= totalPages} onClick={() => currentPage < totalPages && setPage(currentPage + 1)} aria-label="Наступна сторінка відгуків"><ChevronRight size={18} aria-hidden="true" /></button>
                </nav>
              )}
            </>
          )}
        </div>
        {!isPublished && <ReviewForm onAdd={review => { addReview(review); setPage(1) }} />}
      </div>
    </section>
  )
}
