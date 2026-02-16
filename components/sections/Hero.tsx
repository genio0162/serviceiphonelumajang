'use client'

import RevealSection from '@/components/ui/RevealSection'

export default function Hero() {
  const scrollToGallery = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden"
      data-model="hero"
      style={{ background: 'transparent' }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <RevealSection>
            <h1 className="text-5xl md:text-8xl font-bold leading-none tracking-tight mb-6 text-white">
              iPhone<br />
              <span className="text-gradient-silver">Repair.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-lg leading-relaxed font-light">
              Pusat perbaikan iPhone #1 di Lumajang. Kami mengembalikan performa perangkat Apple Anda ke kondisi prima dengan standar OEM dan teknisi bersertifikat.
            </p>

            <div className="flex flex-col items-start gap-6">
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <a
                  href="https://wa.me/6285753232458"
                  className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition text-center tracking-wide text-sm"
                >
                  Konsultasi Gratis
                </a>
                <a
                  href="#gallery"
                  onClick={scrollToGallery}
                  className="glass-button text-white px-8 py-4 rounded-full font-bold transition text-center tracking-wide text-sm cursor-pointer"
                >
                  Lihat Gallery
                </a>
              </div>

              <a
                href="https://www.mybss.cloud/loker/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-loker-3d w-full sm:w-auto text-center"
              >
                KLIK DISINI UNTUK LOWONGAN
              </a>
            </div>

            {/* Mini Specs */}
            <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-white mb-1">4.9</div>
                <div className="text-[10px] uppercase tracking-wider text-gray-500">Google Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">15K+</div>
                <div className="text-[10px] uppercase tracking-wider text-gray-500">Device Restored</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">ISO</div>
                <div className="text-[10px] uppercase tracking-wider text-gray-500">Standard Tools</div>
              </div>
            </div>
          </RevealSection>
        </div>

        {/* 3D Space Placeholder */}
        <div className="h-[40vh] md:h-auto pointer-events-none order-1 md:order-2" />
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <i className="fas fa-chevron-down text-xs" />
      </div>
    </section>
  )
}
