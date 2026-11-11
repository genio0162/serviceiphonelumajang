import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import DiagnosisWizard from '@/components/sections/DiagnosisWizard'
import DisplayRepair from '@/components/sections/DisplayRepair'
import Gallery from '@/components/sections/Gallery'
import LogicBoard from '@/components/sections/LogicBoard'
import Housing from '@/components/sections/Housing'
import FAQ from '@/components/sections/FAQ'
import ArticlesSection from '@/components/sections/ArticlesSection'
import IPhoneViewerWrapper from '@/components/3d/IPhoneViewerWrapper'
import { generateArticlesJsonLd } from '@/data/articles'
import { layanan } from '@/data/layanan'
import { SITE } from '@/lib/bisnis'
import Kontak from '@/components/sections/Kontak'
import Link from 'next/link'

// Daftar layanan: tiap item menunjuk ke halaman layanan yang sungguhan.
const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Layanan Service iPhone BSS.id Lumajang',
  numberOfItems: layanan.length,
  itemListElement: layanan.map((l, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: l.judul,
    url: `${SITE}/${l.slug}`,
  })),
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
              Pilih masalah iPhone Anda untuk diagnosa dan solusi cepat.
            </p>
          </div>
          <div className="max-w-5xl mx-auto px-6">
            <DiagnosisWizard />
          </div>
        </section>

        {/* Display Repair Section */}
        <DisplayRepair />

        {/* Gallery Section */}
        <Gallery />

        {/* Logic Board Section */}
        <LogicBoard />

        {/* Housing Section */}
        <Housing />

        {/* Articles Section - 50 SEO Articles */}
        <ArticlesSection />

        {/* Halaman layanan */}
        <section className="py-20 border-t border-white/10" style={{ background: 'transparent' }}>
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-3 text-center">Harga per layanan</h2>
            <p className="text-gray-400 text-center mb-10">Harga langsung dari database toko BSS.id, lengkap dengan masa garansinya.</p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {layanan.map((l) => (
                <Link key={l.slug} href={`/${l.slug}`} className="glass-panel rounded-2xl p-5 hover:bg-white/10 transition">
                  <div className="text-white font-semibold mb-1">{l.judul.replace(' Lumajang', '')}</div>
                  <div className="text-xs text-gray-400">{l.cari ? 'Lihat harga & garansi' : 'Harga setelah diagnosa'} →</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQ />

        {/* Lokasi & Google Maps */}
        <Kontak />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}
