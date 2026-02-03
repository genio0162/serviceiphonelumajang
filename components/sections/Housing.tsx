'use client'

import RevealSection from '@/components/ui/RevealSection'

export default function Housing() {
  return (
    <section
      id="services-housing"
      className="min-h-screen py-24 flex items-center relative overflow-hidden"
      data-model="back"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        {/* 3D Left Area */}
        <div className="h-[400px] md:h-auto order-1" />

        <RevealSection className="order-2">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Laser Precision.<br />
            <span className="text-gray-600">Perfect Finish.</span>
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed font-light text-lg">
            Pecah kaca belakang? Jangan ganti housing fullset yang mahal. Kami menggunakan mesin Laser CNC terkini untuk melepas lem epoxy pabrik dengan presisi mikron.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="border border-white/10 p-6 rounded-2xl bg-white/5">
              <i className="fas fa-crosshairs text-2xl text-white mb-3" />
              <h4 className="font-bold text-white text-sm">Non-Invasive</h4>
              <p className="text-xs text-gray-500 mt-2">Tidak perlu bongkar mesin total, risiko minim.</p>
            </div>
            <div className="border border-white/10 p-6 rounded-2xl bg-white/5">
              <i className="fas fa-shield-alt text-2xl text-white mb-3" />
              <h4 className="font-bold text-white text-sm">Water Seal</h4>
              <p className="text-xs text-gray-500 mt-2">Pemasangan ulang adhesive seal tahan air.</p>
            </div>
          </div>

          <a
            href="https://wa.me/6282218256505?text=Halo%20SIL,%20saya%20mau%20ganti%20kaca%20belakang%20iPhone..."
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition transform"
          >
            <i className="fab fa-whatsapp" />
            Konsultasi Backglass
          </a>
        </RevealSection>
      </div>
    </section>
  )
}
