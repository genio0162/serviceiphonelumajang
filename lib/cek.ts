/** Bentuk jawaban /api/cek, dipakai route (server) dan halaman cek garansi (browser). */
export type PartGaransi = { nama: string; garansi: string; aktif: boolean; sisa: number | null }

export type NotaCek = {
  nota: string
  unit: string
  layanan: string
  tanggal: string
  diambil: string
  total: number
  garansi: string
  aktif: boolean
  sisa: number | null
  sampai: string
  part: PartGaransi[]
}

export type ServisCek = {
  nota: string
  unit: string
  keluhan: string
  status: string
  nada: string
  persen: number
  tahap: string
  estimasi: string
  biaya: number
}

export type DataCek = { ok: true; nomor: string; nama: string; servis: ServisCek[]; nota: NotaCek[] }
export type GagalCek = { ok: false; kode: string; error: string }

/** Kolom isian → nomor WA atau nomor nota. null kalau bukan keduanya. */
export function bacaIsian(teks: string): { nomor: string } | { nota: string } | null {
  const isi = teks.trim()
  if (/^[+\d\s().-]+$/.test(isi)) {
    const angka = isi.replace(/\D/g, '').replace(/^0/, '62').replace(/^8/, '628')
    return /^628\d{7,12}$/.test(angka) ? { nomor: angka } : null
  }
  const berawalan = /^(nota\s*)?bss/i.test(isi)
  const nota = isi.replace(/^nota\s*/i, '').replace(/^bss[\s-]*/i, '').toUpperCase()
  // Tanpa awalan BSS, kode nota harus berisi angka supaya kata biasa tidak dianggap nota.
  if (/^[A-Z0-9]{3,10}$/.test(nota) && (berawalan || /\d/.test(nota))) return { nota: `BSS-${nota}` }
  // Nota dengan awalan lain diteruskan apa adanya.
  return /^[A-Z0-9]{2,5}-[A-Z0-9]{3,12}$/.test(nota) ? { nota } : null
}
