import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/components/cart-context'
import { ShopShell } from '@/components/shop-shell'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-manrope' })

export const metadata: Metadata = {
  title: 'Vitaflux — вітаміни та добавки для щоденної турботи',
  description: 'Знайдіть вітаміни, мінерали та харчові добавки для вашого ритму життя у вітрині Vitaflux.',
  icons: { icon: '/vitaflux-icon.svg' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#fdfcf8' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className={`${manrope.variable} bg-background`}>
      <body className="antialiased">
        <CartProvider><ShopShell>{children}</ShopShell></CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
