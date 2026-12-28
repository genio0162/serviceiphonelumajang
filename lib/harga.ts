import { HARGA, type BarisHarga, type Varian } from '@/data/harga'

export type DaftarHarga = { baris: readonly BarisHarga[]; langsung: boolean }

type BarisApi = { judul: string; merek: string; kategori: string; variasi: string; harga: number; garansi: string; urutan: number }

/** Urutan tipe dari yang terbaru: 16 Pro Max, 16 Pro, 16, ... X, SE, 8, ... */
function nilaiTipe(tipe: string): number {
  const t = tipe.toLowerCase()
  const dasar = t.startsWith('se') ? (t.includes('2016') ? 5.5 : 8.5) : t.startsWith('x') ? 10 : parseFloat(t) || 0
  const tambahan = [['pro max', 0.4], ['xs max', 0.35], ['pro', 0.3], ['xs', 0.25], ['plus', 0.2], ['xr', 0.15], ['mini', 0.1], ['s', 0.05]] as const
  return dasar + (t.startsWith('se') ? 0 : tambahan.find(([kata]) => t.includes(kata))?.[1] ?? 0)
}

/**
 * Harga live dari database BSS (lewat API publik servicehplumajang.com). Bila
 * API tidak menjawab, dipakai salinan pricelist di data/harga.ts.
 */
export async function ambilHarga(cari: string, kategori: string): Promise<DaftarHarga> {
  const salinan: DaftarHarga = { baris: HARGA[kategori] ?? [], langsung: false }
  try {
    const res = await fetch(`https://www.servicehplumajang.com/api/portal/harga?${new URLSearchParams({ q: cari })}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return salinan
    const data = (await res.json()) as { ok?: boolean; baris?: BarisApi[] }
    if (!data.ok || !data.baris) return salinan

    const peta = new Map<string, Map<string, Varian>>()
    for (const b of [...data.baris].sort((x, y) => x.urutan - y.urutan)) {
      if (b.merek !== 'iPhone' || b.kategori !== kategori || b.judul.includes('(salinan)')) continue
      const tipe = b.judul.replace(/^iphone\s*/i, '')
      const varian = peta.get(tipe) ?? new Map<string, Varian>()
      // Tipe yang tercatat dua kali dengan harga berbeda: tampilkan yang lebih tinggi.
      if ((varian.get(b.variasi)?.[1] ?? 0) < b.harga) {
        varian.set(b.variasi, [b.variasi, b.harga, b.garansi === 'Tanpa garansi' ? '' : b.garansi.replace(/^Garansi /, '')])
      }
      peta.set(tipe, varian)
    }
    const baris = [...peta]
      .map(([tipe, varian]): BarisHarga => [tipe, [...varian.values()]])
      .sort((a, b) => nilaiTipe(b[0]) - nilaiTipe(a[0]))
    return baris.length ? { baris, langsung: true } : salinan
  } catch {
    return salinan
  }
}

export const rupiah = (n: number) => 'Rp ' + Math.round(n).toLocaleString('id-ID')

/** 475000 → "475 rb", 1150000 → "1,15 jt". */
export const rupiahPendek = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 3 })} jt` : `${Math.round(n / 1000)} rb`

/** Harga terendah, untuk satu tipe atau seluruh daftar. */
export function hargaMulai(d: DaftarHarga, tipe?: string): number | null {
  const semua = d.baris.filter(([t]) => !tipe || t.toLowerCase() === tipe.toLowerCase()).flatMap(([, v]) => v.map((x) => x[1]))
  return semua.length ? Math.min(...semua) : null
}
