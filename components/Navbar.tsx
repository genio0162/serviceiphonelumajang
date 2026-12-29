'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import TombolWa from './TombolWa'

const MENU = [
  { href: '/#layanan', label: 'Layanan' },
  { href: '/#harga', label: 'Harga' },
  { href: '/cek-garansi', label: 'Cek garansi' },
  { href: '/articles', label: 'Artikel' },
  { href: '/#lokasi', label: 'Lokasi' },
]

/** Menu atas. Di HP, menu masuk ke tombol garis tiga. */
export default function Navbar() {
  const [buka, setBuka] = useState(false)
  const tutup = () => setBuka(false)

  return (
    <header className={`b-nav${buka ? ' b-nav-buka' : ''}`}>
      <div className="b-nav-dalam">
        <Link href="/" className="b-logo" aria-label="BSS.id Service iPhone Lumajang, ke beranda" onClick={tutup}>
          <Image src="/brand/bss-logo.png" alt="BSS" width={100} height={41} priority />
          <span>Service iPhone</span>
        </Link>

        <nav id="menu-utama" aria-label="Menu utama" className="b-menu" onClick={tutup}>
          {MENU.map((m) => (
            <Link key={m.href} href={m.href}>{m.label}</Link>
          ))}
          <TombolWa kecil label="Chat CS" pesan="Halo BSS, saya lihat dari website. Mau tanya servis iPhone." />
        </nav>

        <button
          type="button"
          className="b-burger"
          aria-expanded={buka}
          aria-controls="menu-utama"
          aria-label={buka ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setBuka(!buka)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
