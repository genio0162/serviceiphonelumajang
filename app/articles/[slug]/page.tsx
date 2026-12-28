import type React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { articles, Article } from '@/data/articles'
import KartuArtikel from '@/components/KartuArtikel'
import TabelHarga from '@/components/TabelHarga'
import TombolWa from '@/components/TombolWa'
import { idJudul, LABEL_KATEGORI, ringkas, tanggalIndo } from '@/lib/artikel'
import { ambilHarga } from '@/lib/harga'

// Generate static params for all articles (SSG)
export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

// Generate metadata for each article
export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    return {
      title: 'Artikel Tidak Ditemukan',
    }
  }

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.keywords,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      url: `https://serviceiphonelumajang.com/articles/${article.slug}`,
      siteName: 'Service iPhone Lumajang',
      locale: 'id_ID',
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
    },
    alternates: {
      canonical: `https://serviceiphonelumajang.com/articles/${article.slug}`,
    },
  }
}

// Ubah **tebal** dan [teks](tautan) di isi artikel menjadi elemen. Tautan hanya
// diterima bila internal (/...) atau https, supaya isi artikel tidak bisa
// menyisipkan skema lain.
function teksInline(teks: string): React.ReactNode[] {
  const hasil: React.ReactNode[] = []
  const pola = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g
  let akhir = 0
  let m: RegExpExecArray | null
  while ((m = pola.exec(teks)) !== null) {
    if (m.index > akhir) hasil.push(teks.slice(akhir, m.index))
    if (m[1]) {
      hasil.push(<strong key={m.index}>{m[1]}</strong>)
    } else if (m[3].startsWith('/')) {
      hasil.push(
        <Link key={m.index} href={m[3]}>
          {m[2]}
        </Link>
      )
    } else if (m[3].startsWith('https://')) {
      hasil.push(
        <a key={m.index} href={m[3]} target="_blank" rel="noopener">
          {m[2]}
        </a>
      )
    } else {
      hasil.push(m[2])
    }
    akhir = pola.lastIndex
  }
  if (akhir < teks.length) hasil.push(teks.slice(akhir))
  return hasil
}

// [[harga:Baterai:13,12,XR]] di isi artikel menjadi kotak contoh harga dari
// pricelist toko, hanya untuk tipe yang disebut.
const HARGA_ARTIKEL: Record<string, { cari: string; judul: string; layanan: string }> = {
  LCD: { cari: 'lcd iphone', judul: 'Ganti LCD', layanan: 'ganti LCD iPhone' },
  Baterai: { cari: 'baterai iphone', judul: 'Ganti baterai', layanan: 'ganti baterai iPhone' },
  Kamera: { cari: 'kamera iphone', judul: 'Ganti kamera belakang', layanan: 'ganti kamera iPhone' },
}
const POLA_HARGA = /^\[\[harga:(\w+):([^\]]+)\]\]$/
const POLA_GAMBAR = /^\[\[gambar:(\/[^|\]]+)\|([^\]]+)\]\]$/

async function KotakHarga({ kategori, tipe }: { kategori: string; tipe: string[] }) {
  const k = HARGA_ARTIKEL[kategori]
  if (!k) return null
  const semua = await ambilHarga(k.cari, kategori)
  const baris = semua.baris.filter(([t]) => tipe.includes(t))
  return baris.length > 0 ? <TabelHarga judul={k.judul} layanan={k.layanan} daftar={{ ...semua, baris }} contoh /> : null
}

// Get related articles based on category
function getRelatedArticles(currentArticle: Article, limit: number = 4): Article[] {
  return articles
    .filter((a) => a.id !== currentArticle.id && a.category === currentArticle.category)
    .slice(0, limit)
}

// Get articles with similar keywords
function getSimilarArticles(currentArticle: Article, limit: number = 3): Article[] {
  const currentKeywords = new Set(currentArticle.keywords.map(k => k.toLowerCase()))

  return articles
    .filter((a) => a.id !== currentArticle.id)
    .map((article) => {
      const matchCount = article.keywords.filter(k =>
        currentKeywords.has(k.toLowerCase()) ||
        currentArticle.keywords.some(ck => k.toLowerCase().includes(ck.toLowerCase().split(' ')[0]))
      ).length
      return { article, matchCount }
    })
    .filter((item) => item.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount)
    .slice(0, limit)
    .map((item) => item.article)
}

export default async function ArticlePage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = getRelatedArticles(article)
  const similarArticles = getSimilarArticles(article)

  // JSON-LD for Article
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    keywords: article.keywords.join(', '),
    ...(article.tanggal ? { datePublished: article.tanggal, dateModified: article.tanggal } : {}),
    author: {
      '@type': 'Organization',
      name: 'Service iPhone Lumajang',
      url: 'https://serviceiphonelumajang.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Service iPhone Lumajang',
      logo: {
        '@type': 'ImageObject',
        url: 'https://serviceiphonelumajang.com/favicon.ico',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://serviceiphonelumajang.com/articles/${article.slug}`,
    },
  }

  // JSON-LD for BreadcrumbList
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://serviceiphonelumajang.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Artikel',
        item: 'https://serviceiphonelumajang.com/#articles',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `https://serviceiphonelumajang.com/articles/${article.slug}`,
      },
    ],
  }

  const blok = article.content.split('\n\n').map((b) => b.trim()).filter(Boolean)
  const subjudul = blok.filter((b) => b.startsWith('## ')).map((b) => b.slice(3))
  const serupa = similarArticles.map((a) => a.id)
  const terkait = relatedArticles.filter((a) => !serupa.includes(a.id))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="b-halaman">
        <nav className="b-remah" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link> / <Link href="/articles">Artikel</Link> / <span>{LABEL_KATEGORI[article.category]}</span>
        </nav>
        <h1 className="b-judul-hal">{article.title}</h1>
        <p className="b-lead">{article.excerpt}</p>
        <p className="b-meta">
          Tim BSS.id Lumajang
          {article.tanggal && <> · <time dateTime={article.tanggal}>{tanggalIndo(article.tanggal)}</time></>}
        </p>

        {subjudul.length > 2 && (
          <details className="b-faq b-daftar-isi">
            <summary>Isi artikel</summary>
            <ol>
              {subjudul.map((s) => <li key={s}><a href={`#${idJudul(s)}`}>{s}</a></li>)}
            </ol>
          </details>
        )}

        <div className="b-prosa">
          {blok.map((b, i) => {
            if (b.startsWith('## ')) return <h2 key={i} id={idJudul(b.slice(3))}>{b.slice(3)}</h2>
            const harga = b.match(POLA_HARGA)
            if (harga) return <KotakHarga key={i} kategori={harga[1]} tipe={harga[2].split(',').map((x) => x.trim())} />
            const gambar = b.match(POLA_GAMBAR)
            // eslint-disable-next-line @next/next/no-img-element
            if (gambar) return <img key={i} src={gambar[1]} alt={gambar[2]} width={1000} height={1188} />
            const baris = b.split('\n')
            if (baris.every((x) => x.startsWith('- '))) {
              return <ul key={i}>{baris.map((x, j) => <li key={j}>{teksInline(x.slice(2))}</li>)}</ul>
            }
            if (baris.every((x) => /^\d+\. /.test(x))) {
              return <ol key={i}>{baris.map((x, j) => <li key={j}>{teksInline(x.replace(/^\d+\. /, ''))}</li>)}</ol>
            }
            return <p key={i}>{teksInline(b)}</p>
          })}
        </div>

        <aside className="b-cta-besar">
          <h2>Mau langsung beres?</h2>
          <p>Chat CS BSS, sebut tipe iPhone dan keluhannya. Konsultasi gratis.</p>
          <TombolWa varian="terang" label="Chat CS lewat WhatsApp" pesan={`Halo BSS, saya baca artikel "${article.title}". Mau tanya:`} />
        </aside>
      </article>

      {(similarArticles.length > 0 || terkait.length > 0) && (
        <section className="b-seksi">
          <h2 className="b-judul-seksi">Baca juga</h2>
          <div className="b-grid-artikel">
            {similarArticles.map((a, i) => <KartuArtikel key={a.id} a={ringkas(a)} i={i} />)}
          </div>
          {terkait.length > 0 && (
            <ul className="b-tautan">
              {terkait.map((a) => <li key={a.id}><Link href={`/articles/${a.slug}`}>{a.title}</Link></li>)}
            </ul>
          )}
        </section>
      )}
    </>
  )
}
