import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Frank_Ruhl_Libre, Inter } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { site } from '@/lib/site'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})
const frank = Frank_Ruhl_Libre({ variable: '--font-frank', subsets: ['hebrew'], weight: ['500'] })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Hagah — Meditate on the Word', template: '%s · Hagah' },
  description: site.description,
  applicationName: 'Hagah',
  keywords: [
    'Hagah',
    'KJV Bible app',
    'Strong’s Concordance',
    'scripture meditation',
    'daily declarations',
    'Bible read aloud',
    'Christian app',
    'prayer app',
  ],
  authors: [{ name: site.developer }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Hagah',
    title: 'Hagah — Meditate on the Word day and night',
    description: site.description,
    url: '/',
    images: [{ url: '/hagah-icon.png', width: 512, height: 512, alt: 'Hagah app icon' }],
  },
  twitter: { card: 'summary', title: 'Hagah — Meditate on the Word', description: site.description },
  icons: { apple: '/apple-icon.png' },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Hagah',
  operatingSystem: 'Android',
  applicationCategory: 'LifestyleApplication',
  description: site.description,
  url: site.url,
  downloadUrl: site.playUrl,
  author: { '@type': 'Person', name: site.developer },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${frank.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
