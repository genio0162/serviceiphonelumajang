import type { Metadata } from 'next'
import Link from 'next/link'
import DaftarArtikel from '@/components/DaftarArtikel'
import { articles } from '@/data/articles'
import { ringkas, terbaruDulu } from '@/lib/artikel'
import { SITE } from '@/lib/bisnis'

const judul = 'Artikel & Panduan Service iPhone Lumajang'
const deskripsi =
  'Panduan service iPhone di Lumajang dari BSS.id: harga ganti LCD dan baterai per tipe, penyebab kerusakan, dan info tiap kecamatan.'

export const metadata: Metadata = {
  title: judul,
  description: deskripsi,
  alternates: { canonical: `${SITE}/articles` },
  openGraph: { title: judul, description: deskripsi, url: `${SITE}/articles`, type: 'website', locale: 'id_ID' },
}

export default function HalamanArtikel() {
  return (
    <>
      <nav className="b-remah" aria-label="Breadcrumb">
        <Link href="/">Beranda</Link> / <span>Artikel</span>
      </nav>
      <h1 className="b-judul-hal">Artikel & panduan iPhone</h1>
      <p className="b-lead">Cari tipe atau keluhan iPhone kamu, biar tahu penyebab dan kisaran harganya sebelum datang.</p>
      <DaftarArtikel artikel={terbaruDulu(articles).map(ringkas)} />
    </>
  )
}
