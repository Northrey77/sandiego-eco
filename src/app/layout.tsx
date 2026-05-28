import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'sandiego.eco — Where Ocean Meets Conscience',
    template: '%s | sandiego.eco',
  },
  description:
    'Discover sustainable San Diego. Explore pristine beaches, eco-conscious businesses, and a community committed to living in harmony with its natural environment.',
  keywords: [
    'San Diego',
    'eco',
    'sustainable',
    'beaches',
    'environmental',
    'green living',
    'California',
  ],
  openGraph: {
    title: 'sandiego.eco — Where Ocean Meets Conscience',
    description: 'Discover sustainable San Diego.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
