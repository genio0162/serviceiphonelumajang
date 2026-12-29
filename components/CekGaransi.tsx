'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import TombolWa from './TombolWa'
import { bacaIsian, type DataCek, type GagalCek, type NotaCek, type PartGaransi, type ServisCek } from '@/lib/cek'
import { rupiah } from '@/lib/harga'

/** Penanda sesi untuk tampilan saja; token aslinya di cookie httpOnly. */
const KUNCI = 'bss-cek-sampai'
const simpanSampai = (exp: number) => {
  try {
    if (exp) sessionStorage.setItem(KUNCI, String(exp))
    else sessionStorage.removeItem(KUNCI)
  } catch { /* penyimpanan browser dimatikan */ }
}
const masihMasuk = () => {
  try {
    return Number(sessionStorage.getItem(KUNCI)) > Date.now() + 15000
  } catch {
    return false
  }
}

type Balasan = ({ ok: true } & Record<string, unknown>) | GagalCek

async function panggil(method: string, body?: unknown): Promise<Balasan> {
  try {
    const res = await fetch('/api/cek', {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
    return (await res.json()) as Balasan
  } catch {
    return { ok: false, kode: 'gangguan', error: 'Koneksi terputus. Periksa internet kamu, lalu coba lagi.' }
  }
}

type Tahap = 'isi' | 'kode' | 'muat' | 'hasil'

/** Cek garansi & status servis: nomor WA atau nota → kode WhatsApp → nota milik sendiri. */
export default function CekGaransi() {
  const [tahap, setTahap] = useState<Tahap>('isi')
  const [isian, setIsian] = useState('')
  const [kode, setKode] = useState('')
  const [tantangan, setTantangan] = useState('')
  const [nomor, setNomor] = useState('')
  const [tunggu, setTunggu] = useState(0)
  const [sibuk, setSibuk] = useState(false)
  const [salah, setSalah] = useState<GagalCek | null>(null)
  const [data, setData] = useState<DataCek | null>(null)
  const kolomKode = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (masihMasuk()) muat()
  }, [])

  useEffect(() => {
    if (tunggu <= 0) return
    const t = setTimeout(() => setTunggu(tunggu - 1), 1000)
    return () => clearTimeout(t)
  }, [tunggu])

  useEffect(() => {
    if (tahap === 'kode') kolomKode.current?.focus()
  }, [tahap])

  async function muat() {
    setTahap('muat')
    setSalah(null)
    const r = await panggil('GET')
    if (r.ok) {
      setData(r as unknown as DataCek)
      setTahap('hasil')
      return
    }
    if (r.kode === 'sesi') simpanSampai(0)
    setSalah(r)
    setTahap('isi')
  }

  async function mintaKode(e: FormEvent) {
    e.preventDefault()
    if (sibuk) return
    const tujuan = bacaIsian(isian)
    if (!tujuan) {
      setSalah({ ok: false, kode: 'isian', error: 'Isi nomor WhatsApp (contoh 0812 3456 7890) atau nomor nota (contoh BSS-C282).' })
      return
    }
    setSibuk(true)
    setSalah(null)
    const r = await panggil('POST', tujuan)
    setSibuk(false)
    if (!r.ok) return setSalah(r)
    setTantangan(String(r.tantangan))
    setNomor(String(r.nomor))
    setTunggu(Number(r.ulangDetik))
    setKode('')
    setTahap('kode')
  }

  async function kirimUlang() {
    if (sibuk || tunggu > 0) return
    setSibuk(true)
    setSalah(null)
    const r = await panggil('POST', { tantangan })
    setSibuk(false)
    if (r.ok) {
      setKode('')
      setTunggu(Number(r.ulangDetik))
      return
    }
    setSalah(r)
    if (r.kode === 'kedaluwarsa' || r.kode === 'terlalu_sering') setTahap('isi')
  }

  async function verifikasi(isi: string) {
    if (sibuk || isi.length !== 6) return
    setSibuk(true)
    setSalah(null)
    const r = await panggil('PUT', { tantangan, kode: isi })
    setSibuk(false)
    if (r.ok) {
      simpanSampai(Number(r.exp))
      return muat()
    }
    setSalah(r)
    setKode('')
    if (r.kode === 'kedaluwarsa' || r.kode === 'terlalu_banyak') setTahap('isi')
    else kolomKode.current?.focus()
  }

  async function keluar() {
    simpanSampai(0)
    setData(null)
    setIsian('')
    setTahap('isi')
    await panggil('DELETE')
  }

  const galat = salah && <p className="b-cek-galat" role="alert">{salah.error}</p>
  const bantuan = (
    <div className="b-cek-bantuan">
      <p>{salah ? 'CS juga bisa bantu cek garansi kamu.' : 'Kodenya tidak masuk, atau nomornya sudah ganti?'}</p>
      <TombolWa kecil varian="terang" label="Cek lewat CS" pesan="Halo BSS, saya mau cek garansi servis iPhone saya." />
    </div>
  )

  if (tahap === 'muat') {
    return <div className="b-cek" aria-live="polite"><p className="b-cek-muat">Membuka nota kamu...</p></div>
  }

  if (tahap === 'hasil' && data) return <Hasil data={data} onKeluar={keluar} />

  if (tahap === 'kode') {
    return (
      <form className="b-cek" onSubmit={(e) => { e.preventDefault(); verifikasi(kode) }}>
        <h2>Masukkan kode dari WhatsApp</h2>
        <p>Kode 6 angka sudah dikirim ke <strong className="b-cek-samar">{nomor}</strong> dan berlaku 5 menit. Pesannya menyebut servicehplumajang.com, itu website BSS juga.</p>
        <label htmlFor="cek-kode">Kode 6 angka</label>
        <input
          id="cek-kode"
          ref={kolomKode}
          className="b-cari b-cek-kode"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="••••••"
          value={kode}
          readOnly={sibuk}
          onChange={(e) => {
            const isi = e.target.value.replace(/\D/g, '').slice(0, 6)
            setKode(isi)
            setSalah(null)
            verifikasi(isi)
          }}
        />
        {galat}
        <button type="submit" className="b-btn b-btn-utama" disabled={sibuk || kode.length !== 6}>
          {sibuk ? 'Memeriksa...' : 'Buka nota saya'}
        </button>
        <p className="b-cek-aksi">
          <button type="button" onClick={kirimUlang} disabled={sibuk || tunggu > 0}>
            {tunggu > 0 ? `Kirim ulang dalam ${tunggu} detik` : 'Kirim ulang kode'}
          </button>
          <button type="button" onClick={() => { setSalah(null); setTahap('isi') }}>Ganti nomor</button>
        </p>
        <p className="b-cek-kecil">Jangan kasih kode ini ke siapa pun. Staf BSS tidak pernah memintanya.</p>
        {bantuan}
      </form>
    )
  }

  return (
    <form className="b-cek" onSubmit={mintaKode}>
      <h2>Nomor WhatsApp atau nota kamu</h2>
      <p>Kami kirim kode ke WhatsApp yang kamu pakai waktu servis, jadi cuma kamu yang bisa lihat notanya.</p>
      <label htmlFor="cek-isian">Nomor WhatsApp atau nomor nota</label>
      <input
        id="cek-isian"
        className="b-cari"
        autoComplete="tel"
        maxLength={32}
        placeholder="0812 3456 7890 atau BSS-C282"
        value={isian}
        readOnly={sibuk}
        onChange={(e) => { setIsian(e.target.value); setSalah(null) }}
      />
      {galat}
      <button type="submit" className="b-btn b-btn-utama" disabled={sibuk}>
        {sibuk ? 'Mengirim kode...' : 'Kirim kode ke WhatsApp'}
      </button>
      {bantuan}
    </form>
  )
}

function Hasil({ data, onKeluar }: { data: DataCek; onKeluar: () => void }) {
  const aktif = data.nota.filter((n) => n.aktif).length
  return (
    <div className="b-cek-hasil" aria-live="polite">
      <div className="b-cek-kepala">
        <div>
          <h2>{data.nama ? `Halo ${data.nama}!` : 'Nota kamu'}</h2>
          <p>{aktif ? `${aktif} garansi masih aktif` : 'Tidak ada garansi yang aktif'} · <span className="b-cek-samar">{data.nomor}</span></p>
        </div>
        <button type="button" className="b-chip" onClick={onKeluar}>Keluar</button>
      </div>

      {data.servis.length > 0 && (
        <section>
          <h3 className="b-cek-judul">Sedang di toko</h3>
          {data.servis.map((s) => <KartuServis key={s.nota} s={s} />)}
        </section>
      )}

      <section>
        <h3 className="b-cek-judul">Nota & garansi</h3>
        {data.nota.map((n) => <KartuNota key={n.nota} n={n} />)}
        {data.nota.length === 0 && <p className="b-cek">Belum ada servis yang selesai atas nomor ini.</p>}
      </section>
    </div>
  )
}

function KartuServis({ s }: { s: ServisCek }) {
  return (
    <article className="b-cek b-cek-nota">
      <div className="b-cek-atas">
        <span className="b-cek-no">{s.nota}</span>
        <span className={`b-chip ${s.nada === 'ok' ? 'b-chip-lime' : 'b-warna-3'}`}>{s.status}</span>
      </div>
      <h4>{s.unit}</h4>
      <p>{s.keluhan}</p>
      <div className="b-cek-bar" role="progressbar" aria-valuenow={s.persen} aria-valuemin={0} aria-valuemax={100} aria-label="Kemajuan servis">
        <span style={{ width: `${s.persen}%` }} />
      </div>
      <p><strong>{s.tahap}</strong></p>
      <p className="b-cek-kecil">{[s.estimasi, s.biaya > 0 && `Biaya ${rupiah(s.biaya)}`].filter(Boolean).join(' · ')}</p>
      <TombolWa kecil varian="terang" label="Tanya CS soal servis ini" pesan={`Halo BSS, saya mau tanya perkembangan servis nota ${s.nota} (${s.unit}).`} />
    </article>
  )
}

function teksGaransi(p: PartGaransi) {
  if (!p.garansi) return 'Tanpa garansi'
  return p.sisa !== null && p.sisa < 0 ? p.garansi.replace('s/d', 'Habis') : `Garansi ${p.garansi}`
}

function KartuNota({ n }: { n: NotaCek }) {
  return (
    <article className="b-cek b-cek-nota">
      <div className="b-cek-atas">
        <span className="b-cek-no">{n.nota}</span>
        <span className={`b-chip${n.aktif ? ' b-chip-lime' : ''}`}>{n.aktif ? 'Garansi aktif' : n.garansi}</span>
      </div>
      <h4>{n.unit}</h4>
      <p>{n.layanan}</p>
      {n.aktif && n.sisa !== null && (
        <p className="b-cek-sisa">
          <strong>{n.sisa === 0 ? 'Hari terakhir' : `Sisa ${n.sisa} hari`}</strong> <span>sampai {n.sampai}</span>
        </p>
      )}
      {n.part.length > 0 && (
        <ul className="b-cek-part">
          {n.part.map((p, i) => (
            <li key={i}>
              <span>{p.nama}</span>
              <span className={p.aktif ? 'b-cek-ya' : undefined}>{teksGaransi(p)}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="b-cek-kecil">{[n.diambil ? `Diambil ${n.diambil}` : n.tanggal, `Total ${rupiah(n.total)}`].join(' · ')}</p>
      {n.aktif ? (
        <TombolWa kecil label="Klaim garansi" pesan={`Halo BSS, saya mau klaim garansi untuk nota ${n.nota} (${n.unit}).`} />
      ) : (
        <TombolWa kecil varian="terang" label="Tanya CS soal nota ini" pesan={`Halo BSS, saya mau tanya soal nota ${n.nota} (${n.unit}).`} />
      )}
    </article>
  )
}
