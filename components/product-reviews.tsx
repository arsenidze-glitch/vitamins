'use client'

import { useState, type FormEvent } from 'react'
import { ChevronLeft, ChevronRight, MessageSquare, Star } from 'lucide-react'

const pageSize = 3
const demoReviews = [
  { name: 'Приклад 1', rating: 5, text: 'Зручно, що в картці одразу видно кількість капсул. Легко порівняти з іншою упаковкою.' },
  { name: 'Приклад 2', rating: 4, text: 'Хотілося б побачити більшим шрифтом склад на звороті упаковки.' },
  { name: 'Приклад 3', rating: 5, text: 'Сподобалося, що фото та характеристики зібрані на одній сторінці.' },
  { name: 'Приклад 4', rating: 3, text: 'Було б корисно додати фото капсули, щоб оцінити її розмір.' },
  { name: 'Приклад 5', rating: 4, text: 'Порівнювати формати упаковки зручно, але хотілося б бачити більше фото.' },
  { name: 'Приклад 6', rating: 5, text: 'У картці легко знайти об’єм упаковки та перейти до схожих варіантів.' },
  { name: 'Приклад 7', rating: 4, text: 'Хотілося б окремим рядком побачити умови зберігання з етикетки.' },
]

type Review = (typeof demoReviews)[number]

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
    onAdd({ name: name.trim(), rating: Number(rating), text: text.trim() })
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

export function ProductReviews({ productId, initialPage }: { productId: string; initialPage: number }) {
  const [submissions, setSubmissions] = useState<Review[]>([])
  const [page, setPage] = useState(initialPage)
  const examples = productId === 'omega-3' ? demoReviews : []
  const reviews = [...submissions, ...examples]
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
              <p id="demo-review-note" className="product-review-toolbar">Демонстраційні відгуки, не оцінки покупців.</p>
              <ul className="product-review-list" aria-describedby="demo-review-note">
                {reviews.slice(offset, offset + pageSize).map((review, index) => (
                  <li key={offset + index}>
                    <div className="product-review-meta">
                      <strong>{review.name}</strong>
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
        <ReviewForm onAdd={review => { setSubmissions(current => [review, ...current]); setPage(1) }} />
      </div>
    </section>
  )
}
