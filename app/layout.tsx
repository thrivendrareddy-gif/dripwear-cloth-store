import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AdminProvider } from '@/app/contexts/AdminContext'
import { CartProvider } from '@/app/contexts/CartContext'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'DRIP Streetwear - Premium Gents Wear',
  description: 'DRIP Streetwear - Premium urban gents wear and streetwear collection. Shop the latest styles with authentic street culture vibes.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className="font-sans antialiased bg-background text-foreground">
        <CartProvider>
          <AdminProvider>
            {children}
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </AdminProvider>
        </CartProvider>
      </body>
    </html>
  )
}
