import type { Metadata } from 'next'
import Link from 'next/link'
import CekGaransi from '@/components/CekGaransi'
import { SITE } from '@/lib/bisnis'

const judul = 'Cek Garansi & Status Servis iPhone Lumajang'
const deskripsi =
  'Cek sisa garansi dan status servis iPhone kamu di BSS.id Lumajang dari HP. Cukup nomor WhatsApp atau nomor nota, lalu masukkan kode yang dikirim ke WhatsApp.'

export const metadata: Metadata = {
  title: judul,
  description: deskripsi,
  alternates: { canonical: `${SITE}/cek-garansi` },
  openGraph: { title: judul, description: deskripsi, url: `${SITE}/cek-garansi`, type: 'website', locale: 'id_ID' },
}

const LANGKAH = [
  { judul: 'Isi nomor', isi: 'Nomor WhatsApp yang kamu pakai waktu servis, atau nomor nota di struk.' },
  { judul: 'Masukkan kode', isi: 'Kode 6 angka masuk ke WhatsApp kamu dan berlaku 5 menit.' },
  { judul: 'Lihat garansi', isi: 'Sisa hari garansi tiap part langsung kelihatan. Kalau ada kendala, tekan Klaim garansi.' },
]

export default function HalamanCek() {
  return (
    <>
      <nav className="b-remah" aria-label="Breadcrumb">
        <Link href="/">Beranda</Link> / <span>Cek garansi</span>
      </nav>
      <h1 className="b-judul-hal">Cek garansi & status servis</h1>
      <p className="b-lead">Lihat sisa garansi dan progres servis kamu dari rumah, kapan saja.</p>
      <div className="b-cek-tata">
        <CekGaransi />
        <section>
          <h2 className="b-judul-seksi">Caranya</h2>
          <ol className="b-langkah b-langkah-baris">
            {LANGKAH.map((l) => (
              <li key={l.judul}>
                <strong>{l.judul}</strong>
                <span>{l.isi}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  )
}
