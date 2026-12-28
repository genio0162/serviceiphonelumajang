import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Lokasi from '@/components/Lokasi'
import TabelHarga from '@/components/TabelHarga'
import TombolWa from '@/components/TombolWa'
import { ambilLayanan, layanan } from '@/data/layanan'
import { SITE } from '@/lib/bisnis'
import { ambilHarga } from '@/lib/harga'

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

  const nama = l.judul.replace(' Lumajang', '')
  const pesan = `Halo BSS, saya mau tanya ${nama.replace(/^(Ganti|Service)/, (k) => k.toLowerCase())}.`

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="b-halaman">
        <nav className="b-remah" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link> / <span>{nama}</span>
        </nav>
        <h1 className="b-judul-hal">{l.h1}</h1>
        {l.intro.map((p, i) => <p key={i} className="b-lead">{p}</p>)}
        <div className="b-cta-baris">
          <TombolWa label="Tanya lewat WhatsApp" pesan={pesan} />
          <a href="#lokasi" className="b-btn b-btn-terang">Lokasi toko</a>
        </div>

        {harga ? (
          <TabelHarga judul={`Harga ${nama}`} layanan={nama.replace('Ganti', 'ganti')} daftar={harga} />
        ) : (
          <section className="b-prosa">
            <h2>Harga {nama}</h2>
            <p>
              Biaya perbaikan mesin ditentukan setelah diagnosa, karena penyebab kerusakannya berbeda-beda. Untuk harga part
              lain, lihat <a href="https://www.servicehplumajang.com/price-list/iphone">daftar harga lengkap iPhone</a> atau
              tanyakan lewat WhatsApp.
            </p>
          </section>
        )}

        <section>
          <h2 className="b-judul-seksi">Cara pengerjaan</h2>
          <ol className="b-langkah b-langkah-baris">
            {l.proses.map((p) => <li key={p}><span>{p}</span></li>)}
          </ol>
        </section>

        <section className="b-seksi">
          <h2 className="b-judul-seksi">Foto dari toko dan meja teknisi kami</h2>
          <div className="b-foto-dua">
            {l.foto.map((f) => (
              <Image key={f.src} src={f.src} alt={f.alt} width={420} height={420} className="b-foto" />
            ))}
          </div>
        </section>

        <section className="b-seksi">
          <h2 className="b-judul-seksi">Pertanyaan umum</h2>
          {l.faq.map((f) => (
            <details key={f.q} className="b-faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>

        <section className="b-seksi">
          <h2 className="b-judul-seksi">Layanan lain</h2>
          <p className="b-lompat">
            {layanan.filter((x) => x.slug !== l.slug).map((x) => (
              <Link key={x.slug} href={`/${x.slug}`} className="b-chip">{x.judul.replace(' Lumajang', '')}</Link>
            ))}
          </p>
          {l.artikel && (
            <p>Baca juga: <Link href={`/articles/${l.artikel}`} className="b-link-panah">panduan lengkap {nama}</Link></p>
          )}
        </section>
      </article>

      <Lokasi />
    </>
  )
}
