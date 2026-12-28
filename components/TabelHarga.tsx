'use client'

import { useState } from 'react'
import { IkonWa } from './TombolWa'
import { TANGGAL_HARGA } from '@/data/harga'
import { waLink } from '@/lib/bisnis'
import { rupiah, type DaftarHarga } from '@/lib/harga'

const AWAL = 8
const WARNA: Record<string, string> = { standart: 'std', premium: 'pre', oled: 'oled' }

/** Tabel harga satu layanan. Semua tipe ada di HTML; yang belum tampil hanya disembunyikan. */
export default function TabelHarga({ judul, layanan, daftar, contoh = false }: { judul: string; layanan: string; daftar: DaftarHarga; contoh?: boolean }) {
  const [cari, setCari] = useState('')
  const [semua, setSemua] = useState(false)

  const kata = cari.toLowerCase().replace('iphone', '').trim()
  const cocok = daftar.baris.filter(([tipe]) => tipe.toLowerCase().includes(kata)).map(([tipe]) => tipe)
  const tampil = new Set(semua || kata ? cocok : cocok.slice(0, AWAL))
  const sisa = cocok.length - tampil.size

  return (
    <div className="b-harga">
      <div className="b-harga-kepala">
        <h2>{judul}</h2>
        <span className="b-chip b-chip-lime">{daftar.langsung ? 'Dari database toko' : `Harga ${TANGGAL_HARGA}`}</span>
        {!contoh && (
          <input
            type="search"
            className="b-cari"
            placeholder="Cari tipe: 13 Pro, XR..."
            aria-label="Cari tipe iPhone"
            value={cari}
            onChange={(e) => setCari(e.target.value)}
          />
        )}
      </div>
      <ul className="b-harga-list">
        {daftar.baris.map(([tipe, varian]) => (
          <li key={tipe} className="b-harga-baris" hidden={!tampil.has(tipe)}>
            <div className="b-harga-tipe">
              <h3>iPhone {tipe}</h3>
              <a
                href={waLink(`Halo BSS, mau tanya ${layanan} ${tipe}. Bisa ditunggu hari ini?`)}
                target="_blank"
                rel="noopener"
                className="b-harga-tanya"
                aria-label={`Tanya ${layanan} ${tipe} lewat WhatsApp`}
              >
                <IkonWa size={14} /> Tanya
              </a>
            </div>
            <div className="b-harga-varian">
              {varian.map(([nama, harga, garansi]) => (
                <div key={nama} className={`b-q b-q-${WARNA[nama.toLowerCase()] ?? 'ori'}`}>
                  <span className="b-q-nama">{nama}</span>
                  <strong className="b-q-harga">{rupiah(harga)}</strong>
                  <span className="b-q-garansi">garansi {garansi || 'tanya CS'}</span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
      {cocok.length === 0 && <p className="b-harga-catatan">Tipe itu belum ada di daftar. Tanya CS lewat WhatsApp ya.</p>}
      {sisa > 0 && (
        <button type="button" className="b-harga-semua" onClick={() => setSemua(true)}>Lihat {sisa} tipe lainnya ↓</button>
      )}
      <p className="b-harga-catatan">Sudah termasuk pemasangan. Harga bisa berubah sewaktu-waktu, cek dulu ke CS ya.</p>
    </div>
  )
}
