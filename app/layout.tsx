import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { BISNIS, localBusinessJsonLd } from '@/lib/bisnis'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#000000',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://serviceiphonelumajang.com'),
  title: {
    default: 'Service iPhone Lumajang — Ganti LCD, Baterai & Mesin | BSS.id',
    template: '%s | BSS.id Lumajang'
  },
  description: 'Service iPhone di BSS.id Lumajang: ganti LCD, baterai, kaca belakang, port charger, kamera, hingga perbaikan mesin. Harga dari database toko, garansi tertulis. Jl. Kapten Suwandak No.106, Lumajang.',
  keywords: [
    'service iphone lumajang',
    'service apple lumajang',
    'ganti lcd iphone lumajang',
    'ganti baterai iphone lumajang',
    'repair face id lumajang',
    'service ic nand iphone',
    'ganti kaca belakang iphone',
    'iphone mati total lumajang',
    'iphone green screen repair',
    'ganti housing iphone',
    'teknisi iphone lumajang',
    'service hp lumajang terdekat',
    'service iphone jember',
    'service iphone probolinggo',
    'service macbook lumajang',
    'upgrade storage iphone lumajang',
    'repair logic board iphone',
    'service iphone 16 lumajang',
    'service iphone 15 lumajang',
    'service iphone 14 lumajang',
    'service iphone 13 lumajang',
    'service iphone 12 lumajang',
    'ganti ic cas iphone lumajang',
    'iphone bootloop lumajang',
    'iphone restart sendiri lumajang'
  ],
  authors: [{ name: 'BSS.id', url: 'https://serviceiphonelumajang.com' }],
  creator: 'BSS.id',
  publisher: 'BSS.id',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://serviceiphonelumajang.com',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://serviceiphonelumajang.com',
    siteName: 'BSS.id Service iPhone Lumajang',
    title: 'Service iPhone Lumajang | BSS.id',
    description: 'Solusi mati total, ganti kaca, & upgrade storage iPhone Anda. Teknisi Expert, Alat Presisi. Service iPhone terpercaya di Lumajang.',
    images: [{ url: '/gallery/1.jpg', alt: 'Toko BSS.id Lumajang' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Service iPhone Lumajang | BSS.id',
    description: 'Solusi mati total, ganti kaca, & upgrade storage iPhone Anda. Teknisi Expert.',
    images: ['/gallery/1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  category: 'technology',
  other: {
    'geo.region': 'ID-JI',
    'geo.placename': 'Lumajang',
    'geo.position': `${BISNIS.lat};${BISNIS.lng}`,
    'ICBM': `${BISNIS.lat}, ${BISNIS.lng}`,
    'coverage': 'Lumajang, Jember, Probolinggo, Jawa Timur',
    'revisit-after': '1 days',
  },
}

// JSON-LD Structured Data
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    localBusinessJsonLd,
    {
      '@type': 'Organization',
      '@id': 'https://serviceiphonelumajang.com/#organization',
      name: 'BSS.id',
      url: 'https://serviceiphonelumajang.com',
      logo: 'https://serviceiphonelumajang.com/gallery/1.jpg',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+6282334522055',
        contactType: 'customer service',
        availableLanguage: ['Indonesian', 'English']
      }
    },
    {
      '@type': 'WebSite',
      '@id': 'https://serviceiphonelumajang.com/#website',
      url: 'https://serviceiphonelumajang.com',
      name: 'BSS.id Service iPhone Lumajang',
      description: 'Pusat service iPhone dan Apple terpercaya di Lumajang, Jawa Timur',
      publisher: { '@id': 'https://serviceiphonelumajang.com/#organization' }
    }
  ]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-black text-premium-platinum antialiased selection:bg-white selection:text-black`}>
        {children}
      </body>
    </html>
  )
}
