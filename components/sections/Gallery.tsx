'use client'

import { useState } from 'react'
import Image from 'next/image'
import RevealSection from '@/components/ui/RevealSection'

const galleryImages = [
  { src: '/gallery/1.jpg', alt: 'Tim BSS.id di toko Jl. Kapten Suwandak Lumajang' },
  { src: '/gallery/2.jpg', alt: 'Peralatan diagnosa dan power supply di meja teknisi BSS' },
  { src: '/gallery/3.jpg', alt: 'Teknisi BSS memeriksa iPhone di bawah mikroskop' },
  { src: '/gallery/4.jpg', alt: 'Teknisi BSS memperbaiki mesin iPhone' },
  { src: '/gallery/5.jpg', alt: 'Papan mesin iPhone di bawah mikroskop BSS' },
  { src: '/gallery/6.jpg', alt: 'Meja layanan pelanggan toko BSS Lumajang' },
  { src: '/gallery/7.jpg', alt: 'Pengerjaan papan iPhone di meja teknisi BSS' },
  { src: '/gallery/8.jpg', alt: 'Ruang kerja teknisi iPhone BSS Lumajang' },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const openLightbox = (index: number) => {
    setSelectedImage(index)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = 'auto'
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)
    }
  }

  return (
    <>
      <section id="gallery" className="py-24 relative overflow-hidden" style={{ background: 'transparent' }}>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header */}
          <RevealSection className="text-center mb-16">
            <span className="border border-white/30 text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-widest backdrop-blur-sm">
              Workshop & Equipment
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mt-6 mb-4">
              5+ Tahun Pengalaman
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-light">
              Didukung peralatan profesional kelas industri dan teknisi berpengalaman.
              Kami tidak hanya memperbaiki, kami memahami setiap komponen iPhone Anda.
            </p>
          </RevealSection>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.map((image, index) => (
              <RevealSection key={image.src} delay={index * 50}>
                <div
                  className="relative aspect-square overflow-hidden rounded-2xl cursor-pointer group"
                  onClick={() => openLightbox(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <i className="fas fa-expand text-white text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          {/* Trust Badges */}
          <RevealSection delay={400}>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { value: '5+', label: 'Tahun Pengalaman', icon: 'fa-award' },
                { value: '15K+', label: 'iPhone Diperbaiki', icon: 'fa-mobile-screen' },
                { value: '98%', label: 'Tingkat Sukses', icon: 'fa-chart-line' },
                { value: '60', label: 'Hari Garansi Maks.', icon: 'fa-shield-halved' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
                  <i className={`fas ${stat.icon} text-2xl text-white/50 mb-3`} />
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </RevealSection>

          {/* CTA */}
          <RevealSection delay={500} className="mt-12 text-center">
            <a
              href="https://csbss.online/"
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition transform"
            >
              <i className="fab fa-whatsapp" />
              Diagnosa Gratis Sekarang
            </a>
          </RevealSection>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <i className="fas fa-times text-3xl" />
          </button>

          {/* Previous Button */}
          <button
            className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors z-10 p-4"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            aria-label="Previous"
          >
            <i className="fas fa-chevron-left text-2xl md:text-3xl" />
          </button>

          {/* Next Button */}
          <button
            className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors z-10 p-4"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            aria-label="Next"
          >
            <i className="fas fa-chevron-right text-2xl md:text-3xl" />
          </button>

          {/* Image Container */}
          <div
            className="relative w-[90vw] h-[80vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm font-mono">
            {selectedImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </>
  )
}
