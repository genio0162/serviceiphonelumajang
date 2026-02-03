'use client'

import RevealSection from '@/components/ui/RevealSection'

const services = [
  {
    icon: 'fa-memory',
    title: 'NAND Flash Storage',
    description: 'Solusi untuk iPhone stuck logo Apple penuh (Storage Full), Error 4013, atau upgrade kapasitas dari 64GB ke 256GB/512GB tanpa ganti HP.',
    features: ['Program Syscfg Data', 'WiFi/BT Unlock']
  },
  {
    icon: 'fa-car-battery',
    title: 'Power Management',
    description: 'Perbaikan jalur VDD_MAIN yang short, penggantian IC Power, IC Charging (Hydra/U2), dan diagnosa kebocoran arus (leakage) penyebab baterai boros.',
    features: ['Thermal Camera Scan', 'Current Analysis']
  },
  {
    icon: 'fa-face-smile',
    title: 'Face ID & Sensors',
    description: 'Perbaikan sensor TrueDepth (Dot Projector & Flood Illuminator) yang menyebabkan Face ID mati atau pesan "Move iPhone Lower/Higher".',
    features: ['Tanpa Ganti Modul', 'TrueTone Restore']
  }
]

export default function LogicBoard() {
  return (
    <section id="services-teardown" className="min-h-screen py-24 relative" style={{ background: 'transparent' }}>
      {/* Background removed for transparency */}

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <RevealSection className="text-center mb-16">
          <span className="border border-white/30 text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-widest backdrop-blur-sm">
            Level 3 Board Repair
          </span>
          <h2 className="text-5xl md:text-7xl font-bold text-white mt-6 mb-4">Deep Engineering.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            Kami tidak hanya mengganti part. Kami memahami skematik dan melakukan microsoldering pada level komponen chipset.
          </p>
        </RevealSection>

        {/* Technical Specs Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <RevealSection key={service.title} delay={index * 100}>
              <div className="glass-panel p-8 rounded-3xl hover:bg-white/5 transition duration-500 h-full">
                <div className="h-10 w-10 bg-white text-black flex items-center justify-center rounded-lg text-lg mb-6">
                  <i className={`fas ${service.icon}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-xs text-gray-500">
                      <i className="fas fa-check text-white" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Spacer for 3D visibility */}
        <div className="h-32" />
      </div>
    </section>
  )
}
