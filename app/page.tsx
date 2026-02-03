import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import DiagnosisWizard from '@/components/sections/DiagnosisWizard'
import DisplayRepair from '@/components/sections/DisplayRepair'
import TeardownAnimation from '@/components/sections/TeardownAnimation'
import LogicBoard from '@/components/sections/LogicBoard'
import Housing from '@/components/sections/Housing'
import FAQ from '@/components/sections/FAQ'
import ArticlesSection from '@/components/sections/ArticlesSection'
import IPhoneViewerWrapper from '@/components/3d/IPhoneViewerWrapper'
import { generateArticlesJsonLd } from '@/data/articles'

// Generate ItemList JSON-LD for services
const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Layanan Service iPhone Lumajang',
  description: 'Daftar lengkap layanan perbaikan iPhone dan Apple di Lumajang',
  numberOfItems: 10,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Ganti LCD iPhone Original',
      description: 'Penggantian LCD iPhone dengan pilihan original copotan, OLED premium, atau Incell',
      url: 'https://serviceiphonelumajang.com/#ganti-lcd-iphone-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Ganti Baterai iPhone Health 100%',
      description: 'Penggantian baterai iPhone dengan kapasitas health 100% bergaransi',
      url: 'https://serviceiphonelumajang.com/#ganti-baterai-iphone-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Repair Face ID',
      description: 'Perbaikan Face ID tanpa ganti modul TrueDepth yang mahal',
      url: 'https://serviceiphonelumajang.com/#iphone-face-id-rusak-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'Repair Logic Board',
      description: 'Perbaikan logic board level microsolder untuk mati total dan short',
      url: 'https://serviceiphonelumajang.com/#repair-logic-board-iphone-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 5,
      name: 'Ganti Kaca Belakang Laser',
      description: 'Penggantian kaca belakang iPhone dengan mesin laser presisi',
      url: 'https://serviceiphonelumajang.com/#ganti-kaca-iphone-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 6,
      name: 'Upgrade Storage NAND',
      description: 'Upgrade kapasitas storage iPhone dari 64GB ke 256GB/512GB',
      url: 'https://serviceiphonelumajang.com/#upgrade-storage-iphone-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 7,
      name: 'Repair Green Screen',
      description: 'Perbaikan green screen iPhone 13 Pro tanpa ganti LCD',
      url: 'https://serviceiphonelumajang.com/#iphone-green-screen-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 8,
      name: 'Service iPhone Mati Total',
      description: 'Diagnosa dan perbaikan iPhone mati total dengan analisis mendalam',
      url: 'https://serviceiphonelumajang.com/#iphone-mati-total-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 9,
      name: 'Service MacBook',
      description: 'Perbaikan MacBook termasuk keyboard, SSD, dan logic board',
      url: 'https://serviceiphonelumajang.com/#service-macbook-lumajang'
    },
    {
      '@type': 'ListItem',
      position: 10,
      name: 'Service iPad',
      description: 'Perbaikan iPad termasuk LCD, baterai, dan charging port',
      url: 'https://serviceiphonelumajang.com/#service-ipad-lumajang'
    }
  ]
}

// Generate BreadcrumbList JSON-LD
const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://serviceiphonelumajang.com'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Service iPhone',
      item: 'https://serviceiphonelumajang.com/#services-lcd'
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Artikel',
      item: 'https://serviceiphonelumajang.com/#articles'
    }
  ]
}

export default function Home() {
  const articlesJsonLd = generateArticlesJsonLd()

  return (
    <>
      {/* Additional JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articlesJsonLd) }}
      />

      {/* 3D Viewer */}
      <IPhoneViewerWrapper />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-[10] pt-16" style={{ background: 'transparent', pointerEvents: 'auto' }}>
        {/* Hero Section */}
        <Hero />

        {/* Diagnosis Section */}
        <section className="py-20 border-t border-white/5 relative" style={{ background: 'transparent' }}>
          <div className="max-w-4xl mx-auto px-6 text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Deteksi Masalah Anda</h2>
            <p className="text-gray-400 font-light">
              Jawab beberapa pertanyaan untuk diagnosa awal iPhone Anda.
            </p>
          </div>
          <div className="reveal-section max-w-3xl mx-auto px-6">
            <DiagnosisWizard />
          </div>
        </section>

        {/* Display Repair Section */}
        <DisplayRepair />

        {/* Teardown Animation Section */}
        <TeardownAnimation />

        {/* Logic Board Section */}
        <LogicBoard />

        {/* Housing Section */}
        <Housing />

        {/* Articles Section - 50 SEO Articles */}
        <ArticlesSection />

        {/* FAQ Section */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}
