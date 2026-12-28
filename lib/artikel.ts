import type { Article } from '@/data/articles'

export const LABEL_KATEGORI: Record<Article['category'], string> = {
  tips: 'Tips & trik',
  harga: 'Harga',
  kerusakan: 'Kerusakan',
  model: 'Tipe iPhone',
  layanan: 'Layanan',
  wilayah: 'Kecamatan',
  teknis: 'Teknis',
}

/** Bagian artikel yang dibutuhkan kartu dan daftar, tanpa isi lengkapnya. */
export type RingkasArtikel = Pick<Article, 'slug' | 'title' | 'excerpt' | 'category' | 'tanggal'>

export const ringkas = ({ slug, title, excerpt, category, tanggal }: Article): RingkasArtikel => ({ slug, title, excerpt, category, tanggal })

/** Urutkan artikel, terbaru dulu. */
export const terbaruDulu = (daftar: Article[]) => [...daftar].sort((a, b) => b.id - a.id)

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

/** '2026-12-28' → '28 Desember 2026'. */
export function tanggalIndo(t: string) {
  const [tahun, bulan, hari] = t.split('-').map(Number)
  return `${hari} ${BULAN[bulan - 1]} ${tahun}`
}

export const idJudul = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
