import type { Metadata } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { CartProvider } from '@/lib/cartContext'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const lato = Lato({
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Suruchi Blossoms - Premium Handmade Crochet',
  description: 'Handcrafted crochet made with love and precision.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable} font-sans flex flex-col min-h-screen`}>
        <CartProvider>
          <Navbar />
          <div id="main-content" className="flex-grow">
            {children}
          </div>
          <WhatsAppButton />
          <Footer />
          <Toaster position="bottom-center" />
        </CartProvider>
      </body>
    </html>
  )
}
