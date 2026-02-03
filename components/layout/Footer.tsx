import Link from 'next/link'

export default function Footer() {
  const services = [
    { label: 'Ganti LCD Original', href: '#ganti-lcd-iphone-lumajang' },
    { label: 'Ganti Baterai', href: '#ganti-baterai-iphone-lumajang' },
    { label: 'Repair Face ID', href: '#iphone-face-id-rusak-lumajang' },
    { label: 'Logic Board Repair', href: '#repair-logic-board-iphone-lumajang' },
    { label: 'Ganti Kaca Belakang', href: '#ganti-kaca-iphone-lumajang' },
    { label: 'Upgrade Storage', href: '#upgrade-storage-iphone-lumajang' },
  ]

  const models = [
    { label: 'iPhone 16', href: '#service-iphone-16-lumajang' },
    { label: 'iPhone 15', href: '#service-iphone-15-lumajang' },
    { label: 'iPhone 14', href: '#service-iphone-14-lumajang' },
    { label: 'iPhone 13', href: '#service-iphone-13-lumajang' },
    { label: 'iPhone 12', href: '#service-iphone-12-lumajang' },
    { label: 'iPhone 11', href: '#service-iphone-11-lumajang' },
  ]

  return (
    <footer className="bg-black py-20 border-t border-white/10 text-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <i className="fab fa-apple text-2xl text-white" />
              <span className="font-bold text-xl text-white">SiL.</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              Service iPhone Lumajang adalah penyedia jasa perbaikan independen yang berfokus pada kualitas sparepart original dan kejujuran diagnosa. Melayani area Lumajang, Jember, Probolinggo, dan sekitarnya.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/ibgadget.lumajang"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram" />
              </a>
              <a
                href="https://wa.me/6282218256505"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp" />
              </a>
              <a
                href="https://tiktok.com/@ibgadget.lumajang"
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
                <span>Jl. Kapten Suwandak No.106<br />Lumajang, Jawa Timur 67316</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-phone mt-1" />
                <a href="tel:+6282218256505" className="hover:text-white transition">
                  +62 822-1825-6505
                </a>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-clock mt-1" />
                <span>09:00 - 20:30 WIB<br />Senin - Sabtu</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 gap-4">
          <p>&copy; {new Date().getFullYear()} Service iPhone Lumajang. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>

        {/* SEO Footer Links */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-[10px] text-gray-600 text-center leading-loose">
            Service iPhone Lumajang | Service Apple Lumajang | Ganti LCD iPhone Lumajang | Ganti Baterai iPhone Lumajang |
            Repair Face ID Lumajang | Service iPhone Mati Total Lumajang | Ganti Kaca Belakang iPhone Lumajang |
            Service iPhone 16 Lumajang | Service iPhone 15 Lumajang | Service iPhone 14 Lumajang | Service iPhone 13 Lumajang |
            Service iPhone 12 Lumajang | Service iPhone 11 Lumajang | Service MacBook Lumajang | Service iPad Lumajang |
            Teknisi iPhone Lumajang | Repair Logic Board iPhone Lumajang | Upgrade Storage iPhone Lumajang |
            Service iPhone Jember | Service iPhone Probolinggo | Service iPhone Jawa Timur
          </p>
        </div>
      </div>
    </footer>
  )
}
