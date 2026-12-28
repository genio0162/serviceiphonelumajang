'use client'

import { useState } from 'react'
import KartuArtikel from './KartuArtikel'
import { LABEL_KATEGORI, type RingkasArtikel } from '@/lib/artikel'

const AWAL = 12

/**
 * Daftar semua artikel dengan pencarian dan pilihan kategori. Semua kartu ada
 * di HTML (yang belum tampil hanya disembunyikan), jadi Google menemukan semua link.
 */
export default function DaftarArtikel({ artikel }: { artikel: RingkasArtikel[] }) {
  const [cari, setCari] = useState('')
  const [kategori, setKategori] = useState<RingkasArtikel['category'] | null>(null)
  const [semua, setSemua] = useState(false)

  const kata = cari.toLowerCase().split(/\s+/).filter(Boolean)
  const cocok = artikel.filter((a) => {
    const teks = `${a.title} ${a.excerpt}`.toLowerCase()
    return (!kategori || a.category === kategori) && kata.every((k) => teks.includes(k))
  })
  const tampil = new Set((semua ? cocok : cocok.slice(0, AWAL)).map((a) => a.slug))
  const sisa = cocok.length - tampil.size

  return (
    <>
      <input
        type="search"
        className="b-cari"
        placeholder="Cari: mati total, LCD 13, baterai..."
        aria-label="Cari artikel"
        value={cari}
        onChange={(e) => setCari(e.target.value)}
      />
      <div className="b-lompat">
        <button type="button" className="b-chip" aria-pressed={!kategori} onClick={() => setKategori(null)}>Semua ({artikel.length})</button>
        {(Object.keys(LABEL_KATEGORI) as RingkasArtikel['category'][]).map((k) => (
          <button key={k} type="button" className="b-chip" aria-pressed={kategori === k} onClick={() => setKategori(k)}>
            {LABEL_KATEGORI[k]} ({artikel.filter((a) => a.category === k).length})
          </button>
        ))}
      </div>
      <div className="b-grid-artikel">
        {artikel.map((a, i) => (
          <KartuArtikel key={a.slug} a={a} i={i} hidden={!tampil.has(a.slug)} />
        ))}
      </div>
      {cocok.length === 0 && <p className="b-lead">Belum ada artikel yang cocok. Coba kata lain, atau langsung chat CS.</p>}
      {sisa > 0 && (
        <button type="button" className="b-btn b-btn-terang b-tengah" onClick={() => setSemua(true)}>Tampilkan {sisa} artikel lagi</button>
      )}
    </>
  )
}
