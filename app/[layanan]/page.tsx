import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Kontak from '@/components/sections/Kontak'
import { ambilLayanan, layanan } from '@/data/layanan'
import { SITE, waLink } from '@/lib/bisnis'

export const revalidate = 3600
export const dynamicParams = false

export function generateStaticParams() {
  return layanan.map((l) => ({ layanan: l.slug }))
}

type Props = { params: Promise<{ layanan: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = ambilLayanan((await params).layanan)
  if (!l) return {}
  const url = `${SITE}/${l.slug}`
  return {
    title: `${l.judul} — Harga & Garansi`,
    description: l.deskripsi,
    alternates: { canonical: url },
    openGraph: { title: `${l.judul} | BSS.id`, description: l.deskripsi, url, type: 'website', locale: 'id_ID' },
  }
}

type Baris = { judul: string; merek: string; kategori: string; variasi: string; harga: number; garansi: string; urutan: number }
type Model = { judul: string; pilihan: Baris[] }

/** Harga live dari database BSS (lewat API publik servicehplumajang.com). */
async function ambilHarga(cari: string, kategori: string): Promise<{ model: Model[]; total: number } | null> {
  try {
    const res = await fetch(`https://www.servicehplumajang.com/api/portal/harga?${new URLSearchParams({ q: cari })}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return null
    const data = (await res.json()) as { ok?: boolean; baris?: Baris[]; total?: number }
    if (!data.ok || !data.baris) return null
    const peta = new Map<string, Baris[]>()
    for (const b of data.baris) {
      if (b.merek !== 'iPhone' || b.kategori !== kategori) continue
      peta.set(b.judul, [...(peta.get(b.judul) || []), b])
    }
    const model = [...peta].map(([judul, pilihan]) => ({ judul, pilihan: pilihan.sort((a, b) => a.urutan - b.urutan) }))
    return model.length ? { model, total: data.total || model.length } : null
  } catch {
    return null
  }
}

const rupiah = (n: number) => 'Rp ' + Math.round(n).toLocaleString('id-ID')

export default async function HalamanLayanan({ params }: Props) {
  const l = ambilLayanan((await params).layanan)
  if (!l) notFound()
  const harga = l.cari && l.kategori ? await ambilHarga(l.cari, l.kategori) : null
  const url = `${SITE}/${l.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: l.judul,
        description: l.deskripsi,
        url,
        areaServed: { '@type': 'City', name: 'Lumajang' },
        provider: { '@id': `${SITE}/#business` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: l.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE },
          { '@type': 'ListItem', position: 2, name: l.judul, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="min-h-screen bg-black pt-24 pb-8">
        <article className="max-w-4xl mx-auto px-6">
          <nav className="mb-8 text-sm text-gray-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition">Beranda</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-400">{l.judul}</span>
          </nav>

          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">{l.h1}</h1>
          {l.intro.map((p, i) => (
            <p key={i} className="text-lg text-gray-300 mb-4 leading-relaxed">{p}</p>
          ))}

          <div className="flex flex-wrap gap-3 mt-6 mb-12">
            <a
              href={waLink(`Halo BSS, saya mau tanya ${l.judul.replace(' Lumajang', '').toLowerCase()}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold"
            >
              <i className="fab fa-whatsapp" /> Tanya lewat WhatsApp
            </a>
            <a href="#lokasi" className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-full">
              <i className="fas fa-location-dot" /> Lokasi toko
            </a>
          </div>

          <section className="mb-14">
            <h2 className="text-2xl font-bold text-white mb-4">Harga {l.judul.replace(' Lumajang', '')}</h2>
            {harga ? (
              <>
                <div className="overflow-x-auto rounded-2xl border border-white/10">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-white/5 text-gray-400">
                      <tr>
                        <th className="px-4 py-3 font-medium">Tipe</th>
                        <th className="px-4 py-3 font-medium">Pilihan</th>
                        <th className="px-4 py-3 font-medium text-right">Harga</th>
                        <th className="px-4 py-3 font-medium">Garansi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {harga.model.map((m) =>
                        m.pilihan.map((p, i) => (
                          <tr key={m.judul + p.variasi} className={i === 0 ? 'border-t border-white/10' : ''}>
                            <td className="px-4 py-2 text-white whitespace-nowrap">{i === 0 ? m.judul : ''}</td>
                            <td className="px-4 py-2 text-gray-300">{p.variasi}</td>
                            <td className="px-4 py-2 text-white text-right whitespace-nowrap">{rupiah(p.harga)}</td>
                            <td className="px-4 py-2 text-gray-400">{p.garansi}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Harga diambil dari database toko BSS.id dan diperbarui berkala. Tipe lain dan harga terbaru:{' '}
                  <a href="https://www.servicehplumajang.com/price-list/iphone" className="underline hover:text-white">
                    daftar harga lengkap iPhone
                  </a>
                  .
                </p>
              </>
            ) : (
              <p className="text-gray-300 leading-relaxed">
                {l.cari
                  ? 'Daftar harga sedang tidak bisa dimuat. Lihat '
                  : 'Biaya perbaikan mesin ditentukan setelah diagnosa, karena penyebab kerusakannya berbeda-beda. Untuk harga part lain, lihat '}
                <a href="https://www.servicehplumajang.com/price-list/iphone" className="underline text-white">
                  daftar harga lengkap iPhone
                </a>{' '}
                atau tanyakan lewat WhatsApp.
              </p>
            )}
          </section>

          <section className="mb-14">
            <h2 className="text-2xl font-bold text-white mb-4">Cara pengerjaan</h2>
            <ol className="space-y-3 list-decimal list-inside text-gray-300 leading-relaxed">
              {l.proses.map((p, i) => <li key={i}>{p}</li>)}
            </ol>
          </section>

          <section className="mb-14">
            <h2 className="text-2xl font-bold text-white mb-4">Foto dari toko dan meja teknisi kami</h2>
            <div className="grid grid-cols-2 gap-4">
              {l.foto.map((f) => (
                <figure key={f.src} className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image src={f.src} alt={f.alt} fill sizes="(max-width: 768px) 50vw, 400px" className="object-cover" />
                </figure>
              ))}
            </div>
          </section>

          <section className="mb-14">
            <h2 className="text-2xl font-bold text-white mb-4">Pertanyaan umum</h2>
            <div className="space-y-3">
              {l.faq.map((f) => (
                <details key={f.q} className="glass-panel rounded-2xl p-5">
                  <summary className="text-white font-medium cursor-pointer">{f.q}</summary>
                  <p className="text-gray-400 mt-3 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-bold text-white mb-3">Layanan lain</h2>
            <ul className="flex flex-wrap gap-2">
              {layanan
                .filter((x) => x.slug !== l.slug)
                .map((x) => (
                  <li key={x.slug}>
                    <Link href={`/${x.slug}`} className="inline-block border border-white/15 text-gray-300 hover:text-white px-4 py-2 rounded-full text-sm">
                      {x.judul.replace(' Lumajang', '')}
                    </Link>
                  </li>
                ))}
            </ul>
            {l.artikel && (
              <p className="text-sm text-gray-500 mt-4">
                Baca juga: <Link href={`/articles/${l.artikel}`} className="underline hover:text-white">panduan lengkap {l.judul.toLowerCase()}</Link>
              </p>
            )}
          </section>
        </article>
        <Kontak />
      </main>
      <Footer />
    </>
  )
}
