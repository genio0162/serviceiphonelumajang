'use client'

import RevealSection from '@/components/ui/RevealSection'

export default function DisplayRepair() {
  return (
    <section
      id="services-lcd"
      className="min-h-screen py-24 relative flex items-center"
      data-model="cracked"
    >
      {/* Background removed for transparency */}

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Content Left */}
        <RevealSection>
          <div className="flex items-center gap-2 mb-4">
            <i className="fas fa-layer-group text-white text-xl" />
            <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
              Display Technology
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            Kaca Pecah?<br />
            <span className="text-gray-500">Bukan Akhir Segalanya.</span>
          </h2>

          <div className="space-y-8 border-l border-white/10 pl-8">
            <div className="group">
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gray-300 transition">
                Ganti Kaca (Glass Only)
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">
                Metode refurbish premium. Jika LCD & Touchscreen masih normal, kami hanya mengganti lapisan kaca depan menggunakan mesin laminasi OCA Vacuum. Hemat biaya hingga 60% dibanding ganti satu set.
              </p>
              <span className="text-[10px] border border-white/20 px-2 py-1 rounded text-white">
                Original Display Retained
              </span>
            </div>

            <div className="group">
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gray-300 transition">
                Ganti LCD Fullset
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">
                Untuk kerusakan parah (garis hijau/pink, tompel hitam, tidak sentuh). Kami menyediakan opsi Original Copotan (100% Apple), OLED Premium, dan Incell Standard.
              </p>
              <span className="text-[10px] border border-white/20 px-2 py-1 rounded text-white">
                Free TrueTone Copy
              </span>
            </div>

            <div className="group">
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gray-300 transition">
                Repair Green Screen (Jumper)
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">
                Spesialisasi kami untuk iPhone 13 Pro/Max series. Memperbaiki jalur display yang putus tanpa perlu mengganti LCD yang mahal.
              </p>
            </div>
          </div>
        </RevealSection>

        {/* 3D Area */}
        <div className="h-[500px] md:h-full pointer-events-none" />
      </div>
    </section>
  )
}
