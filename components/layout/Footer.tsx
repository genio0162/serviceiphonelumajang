import Link from 'next/link'
import { layanan } from '@/data/layanan'
import { BISNIS } from '@/lib/bisnis'

export default function Footer() {
  const services = layanan.map((l) => ({ label: l.judul.replace(' Lumajang', ''), href: `/${l.slug}` }))

  const models = [
    { label: 'iPhone 16', href: '/articles/service-iphone-16-lumajang' },
    { label: 'iPhone 15', href: '/articles/service-iphone-15-lumajang' },
    { label: 'iPhone 14', href: '/articles/service-iphone-14-lumajang' },
    { label: 'iPhone 13', href: '/articles/service-iphone-13-lumajang' },
    { label: 'iPhone 12', href: '/articles/service-iphone-12-lumajang' },
    { label: 'iPhone 11', href: '/articles/service-iphone-11-lumajang' },
  ]

  return (
    <footer className="bg-black py-20 border-t border-white/10 text-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <i className="fab fa-apple text-2xl text-white" />
              <span className="font-bold text-xl text-white">BSS.id</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              BSS.id (Business Smartphone Solution) adalah tempat service iPhone dan HP Android di Lumajang. Harga transparan dari database toko, garansi tertulis di nota.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/mybss.id"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram" />
              </a>
              <a
                href="https://wa.me/6282334522055"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp" />
              </a>
              <a
                href="https://tiktok.com/@mybss.id"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                aria-label="TikTok"
              >
                <i className="fab fa-tiktok" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Layanan</h4>
            <ul className="space-y-4 text-gray-500">
              {services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* iPhone Models */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Model iPhone</h4>
            <ul className="space-y-4 text-gray-500">
              {models.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Kontak & Lokasi</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex gap-3">
                <i className="fas fa-map-marker-alt mt-1" />
                <a href={BISNIS.maps} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">{BISNIS.jalan}<br />{BISNIS.kota}, {BISNIS.provinsi} {BISNIS.kodePos}</a>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-phone mt-1" />
                <a href="tel:+6282334522055" className="hover:text-white transition">
                  {BISNIS.teleponTampil}
                </a>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-clock mt-1" />
                <span>{BISNIS.jamTampil}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 gap-4">
          <p>&copy; {new Date().getFullYear()} BSS.id — Business Smartphone Solution, Lumajang.</p>
          <div className="flex gap-6">
            <Link href="/#lokasi" className="hover:text-white">Lokasi toko</Link>
            <Link href="/#articles" className="hover:text-white">Artikel</Link>
          </div>
        </div>

        <p className="mt-8 text-xs text-gray-600 text-center">
          Cek harga servis semua merek HP:{' '}
          <a href="https://www.servicehplumajang.com" className="hover:text-white underline">servicehplumajang.com</a>
        </p>
      </div>
    </footer>
  )
}
