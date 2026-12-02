import { CirclePlus, Dumbbell, FlaskConical, Heart, Leaf, Sparkles } from 'lucide-react'

export const categories = [
  { slug: 'vitamins', name: 'Вітаміни', icon: CirclePlus, description: 'Вітамінні добавки в різних дозуваннях. Порівняйте склад і розмір упаковки перед вибором.' },
  { slug: 'minerals', name: 'Мінерали', icon: FlaskConical, description: 'Мінеральні добавки для щоденної рутини. Знайдіть потрібну форму та дозування.' },
  { slug: 'omega', name: 'Омега та жири', icon: Heart, description: 'Добавки з жирними кислотами. Перевірте склад і джерело на етикетці.' },
  { slug: 'sport', name: 'Спорт', icon: Dumbbell, description: 'Добірка добавок для тих, хто веде активний спосіб життя.' },
  { slug: 'beauty', name: 'Краса', icon: Sparkles, description: 'Добавки для щоденної рутини догляду.' },
  { slug: 'wellness', name: 'Здоров’я', icon: Leaf, description: 'Популярні добавки в різних форматах і дозуваннях.' },
]

export const products = [
  { id: 'omega-3', name: 'Омега-3', capsules: 60, strength: '1000 мг', price: 649, category: 'omega', image: '0% 0%', groups: ['Хіти', 'Акції'], collections: ['wellness'], description: 'Омега-3 у капсулах. Упаковка містить 60 капсул; інформацію про джерело та вміст окремих жирних кислот перевіряйте за маркуванням.' },
  { id: 'vitamin-d3', name: 'Вітамін D3', capsules: 90, strength: '2000 МО', price: 399, category: 'vitamins', image: '100% 0%', groups: ['Хіти'], collections: ['wellness'], description: 'Вітамін D3 у капсулах із заявленим дозуванням 2000 МО. В упаковці 90 капсул.' },
  { id: 'magnesium-glycinate', name: 'Магній гліцинат', capsules: 60, strength: '200 мг', price: 579, category: 'minerals', image: '0% 100%', groups: ['Хіти', 'Новинки'], collections: ['sport'], description: 'Магній у формі гліцинату в упаковці на 60 капсул. Точний вміст елементарного магнію наведено на етикетці виробника.' },
  { id: 'vitamin-c', name: 'Вітамін C', capsules: 60, strength: '500 мг', price: 429, category: 'vitamins', image: '100% 100%', groups: ['Хіти', 'Новинки'], collections: ['beauty'], description: 'Вітамін C у капсулах із заявленим дозуванням 500 мг. В упаковці 60 капсул.' },
]

export type Product = (typeof products)[number]

export function details(product: Product) {
  return `${product.capsules} капсул · ${product.strength}`
}

export function money(value: number) {
  return `${value.toLocaleString('uk-UA')} ₴`
}
