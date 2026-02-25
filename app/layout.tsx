import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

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
    default: 'Service iPhone Lumajang (SIL) | Spesialis Repair Mesin, LCD & Kaca Apple #1',
    template: '%s | Service iPhone Lumajang'
  },
  description: 'Pusat perbaikan Apple Premium di Lumajang. Spesialis ganti LCD Green Screen, IC NAND, Face ID, Reballing CPU, Ganti Kaca Belakang Laser, & Baterai Health 100%. Pengerjaan transparan, sparepart original, & bergaransi. Service iPhone terdekat di Lumajang, Jember, Probolinggo, Jawa Timur.',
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
  authors: [{ name: 'Service iPhone Lumajang', url: 'https://serviceiphonelumajang.com' }],
  creator: 'SIL - Service iPhone Lumajang Premium',
  publisher: 'Service iPhone Lumajang',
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
    siteName: 'Service iPhone Lumajang',
    title: 'SIL | Service iPhone & Apple Specialist Lumajang',
    description: 'Solusi mati total, ganti kaca, & upgrade storage iPhone Anda. Teknisi Expert, Alat Presisi. Service iPhone terpercaya di Lumajang.',
    images: [
      {
        url: '/og-premium.jpg',
        width: 1200,
        height: 630,
        alt: 'Service iPhone Lumajang - Spesialis Repair Apple',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SIL | Service iPhone & Apple Specialist Lumajang',
    description: 'Solusi mati total, ganti kaca, & upgrade storage iPhone Anda. Teknisi Expert.',
    images: ['/og-premium.jpg'],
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
  verification: {
    google: 'google-site-verification-code',
  },
  category: 'technology',
  other: {
    'geo.region': 'ID-JI',
    'geo.placename': 'Lumajang',
    'geo.position': '-8.1333;113.2167',
    'ICBM': '-8.1333, 113.2167',
    'coverage': 'Lumajang, Jember, Probolinggo, Jawa Timur',
    'revisit-after': '1 days',
  },
}

// JSON-LD Structured Data
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://serviceiphonelumajang.com/#business',
      name: 'Service iPhone Lumajang (SIL)',
      alternateName: ['SIL Lumajang', 'Service Apple Lumajang', 'Repair iPhone Lumajang'],
      description: 'Pusat perbaikan iPhone dan produk Apple premium di Lumajang. Spesialis ganti LCD, baterai, Face ID, logic board repair, dan ganti kaca belakang dengan laser.',
      url: 'https://serviceiphonelumajang.com',
      logo: 'https://serviceiphonelumajang.com/logo.jpg',
      image: 'https://serviceiphonelumajang.com/og-premium.jpg',
      telephone: '+6282334522055',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Kapten Suwandak No.106',
        addressLocality: 'Lumajang',
        addressRegion: 'Jawa Timur',
        postalCode: '67316',
        addressCountry: 'ID'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '-8.1333',
        longitude: '113.2167'
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '21:00'
        }
      ],
      areaServed: [
        { '@type': 'City', name: 'Lumajang' },
        { '@type': 'City', name: 'Jember' },
        { '@type': 'City', name: 'Probolinggo' },
        { '@type': 'State', name: 'Jawa Timur' }
      ],
      sameAs: [
        'https://instagram.com/mybss.id',
        'https://tiktok.com/@mybss.id',
        'https://wa.me/6282334522055'
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '500',
        bestRating: '5',
        worstRating: '1'
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Layanan Perbaikan iPhone & Apple',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ganti LCD iPhone Original' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Service Logic Board (Mati Total/Short)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ganti Baterai Health 100%' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Repair Face ID' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ganti Kaca Belakang Laser' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Upgrade Storage NAND Flash' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Service MacBook' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Service iPad' } }
        ]
      }
    },
    {
      '@type': 'Organization',
      '@id': 'https://serviceiphonelumajang.com/#organization',
      name: 'Service iPhone Lumajang',
      url: 'https://serviceiphonelumajang.com',
      logo: 'https://serviceiphonelumajang.com/logo.jpg',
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
      name: 'Service iPhone Lumajang',
      description: 'Pusat service iPhone dan Apple terpercaya di Lumajang, Jawa Timur',
      publisher: { '@id': 'https://serviceiphonelumajang.com/#organization' },
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://serviceiphonelumajang.com/?s={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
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
