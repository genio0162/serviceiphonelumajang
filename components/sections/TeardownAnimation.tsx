'use client'

import RevealSection from '@/components/ui/RevealSection'

const components = [
  {
    title: 'OLED Display',
    subtitle: 'Super Retina XDR',
    icon: 'fa-mobile-screen',
    description: 'Layar OLED dengan resolusi tinggi, True Tone, dan HDR10 untuk tampilan terbaik.',
  },
  {
    title: 'A-Series Chip',
    subtitle: '5nm Process',
    icon: 'fa-microchip',
    description: 'Prosesor canggih dengan Neural Engine untuk performa AI dan efisiensi daya.',
  },
  {
    title: 'Li-Ion Battery',
    subtitle: 'Smart Power',
    icon: 'fa-battery-full',
    description: 'Baterai lithium-ion dengan optimasi iOS untuk penggunaan sepanjang hari.',
  },
  {
    title: 'Camera System',
    subtitle: 'Dual/Triple Lens',
    icon: 'fa-camera',
    description: 'Sistem kamera dengan sensor besar, OIS, dan pemrosesan gambar bertenaga AI.',
  },
]

export default function TeardownAnimation() {
  return (
    <section id="teardown-section" className="py-24 relative overflow-hidden" style={{ background: 'transparent' }}>
      {/* Background gradient - removed for transparency */}

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <RevealSection className="text-center mb-16">
          <span className="border border-white/30 text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-widest backdrop-blur-sm">
            Inside iPhone
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mt-6 mb-4">
            Kami Memahami Setiap Komponen
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            Teknisi kami terlatih untuk memahami dan memperbaiki setiap bagian dari iPhone Anda, dari layar hingga logic board.
          </p>
        </RevealSection>

        {/* Components Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {components.map((component, index) => (
            <RevealSection key={component.title} delay={index * 100}>
              <div className="glass-panel p-8 rounded-3xl hover:bg-white/5 transition duration-500 h-full text-center">
                <div className="h-16 w-16 bg-white/10 text-white flex items-center justify-center rounded-2xl text-2xl mb-6 mx-auto">
                  <i className={`fas ${component.icon}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{component.title}</h3>
                <span className="text-xs text-gray-500 block mb-4">{component.subtitle}</span>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {component.description}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Stats */}
        <RevealSection delay={400}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '15K+', label: 'iPhone Diperbaiki' },
              { value: '5+', label: 'Tahun Pengalaman' },
              { value: '90', label: 'Hari Garansi' },
              { value: '98%', label: 'Tingkat Sukses' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 border border-white/10 rounded-2xl">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* CTA */}
        <RevealSection delay={500} className="mt-12 text-center">
          <a
            href="https://wa.me/6282218256505?text=Halo%20SIL,%20saya%20butuh%20diagnosa%20untuk%20iPhone%20saya..."
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition transform"
          >
            <i className="fab fa-whatsapp" />
            Diagnosa Gratis Sekarang
          </a>
        </RevealSection>
      </div>
    </section>
  )
}
