import type { Product } from '@/lib/catalog'

export function ProductInformation({ product }: { product: Product }) {
  return (
    <section id="description" className="section product-section" aria-labelledby="description-title">
      <header className="section-header"><h2 id="description-title">Опис товару</h2></header>
      <div className="product-information">
        <aside className="product-facts" aria-labelledby="product-facts-title">
          <h3 id="product-facts-title">{product.variants?.length ? 'Характеристики базової упаковки' : 'Характеристики'}</h3>
          <dl>
            <div><dt>Формат</dt><dd>Капсули</dd></div>
            <div><dt>В упаковці</dt><dd>{product.capsules} капсул</dd></div>
            <div><dt>На етикетці</dt><dd>{product.strength}</dd></div>
            <div><dt>Артикул</dt><dd className="font-mono">{product.id.toUpperCase()}</dd></div>
          </dl>
        </aside>
        <div className="product-information-copy">
          <p className="product-description">{product.description}</p>
          {product.id === 'omega-3' && (
            <p>Позначення «1000 мг» та вміст EPA і DHA — різні показники. Щоб порівняти цей товар з іншими добавками омега-3, знайдіть на етикетці кількість EPA та DHA й перевірте, для чого наведені ці значення: для однієї капсули чи для цілої порції.</p>
          )}
          <h3>Склад і застосування</h3>
          {product.ingredient && <p><strong>Основний компонент:</strong> {product.ingredient}</p>}
          <p>Перед використанням звірте повний склад, можливі алергени та рекомендації виробника на етикетці. Харчова добавка не замінює різноманітне харчування.</p>
          <h3>Як порівняти упаковки</h3>
          <p>Порівнюйте не лише кількість капсул, а й розмір порції: одна порція може містити більше ніж одну капсулу. Для коректного порівняння перевірте, на яку порцію розраховану кількість компонента вказав виробник.</p>
          {product.variants?.length ? (
            <p>Характеристики в цьому блоці стосуються базової упаковки. Виберіть інший варіант у верхній частині сторінки, щоб побачити його кількість капсул і ціну.</p>
          ) : (
            <p>Термін придатності та умови зберігання перевіряйте на упаковці: ці дані можуть залежати від виробника й партії.</p>
          )}
        </div>
      </div>
    </section>
  )
}
