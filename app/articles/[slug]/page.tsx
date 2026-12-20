import type React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { articles, Article } from '@/data/articles'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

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
      hasil.push(<strong key={m.index} className="text-white">{m[1]}</strong>)
    } else if (m[3].startsWith('/')) {
      hasil.push(
        <Link key={m.index} href={m[3]} className="text-white underline underline-offset-4">
          {m[2]}
        </Link>
      )
    } else if (m[3].startsWith('https://')) {
      hasil.push(
        <a key={m.index} href={m[3]} className="text-white underline underline-offset-4" target="_blank" rel="noopener">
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

  const categoryLabels: Record<string, string> = {
    layanan: 'Layanan',
    kerusakan: 'Kerusakan',
    model: 'Model iPhone',
    teknis: 'Teknis',
  }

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

      <Navbar />

      <main className="min-h-screen bg-black pt-24 pb-16">
        <article className="max-w-4xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/#articles" className="hover:text-white transition">
                  Artikel
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-400 truncate max-w-[200px]">{article.title}</li>
            </ol>
          </nav>

          {/* Category Badge */}
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full">
              {categoryLabels[article.category]}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            {article.excerpt}
          </p>

          {/* Keywords */}
          <div className="flex flex-wrap gap-2 mb-8">
            {article.keywords.map((keyword) => (
              <span
                key={keyword}
                className="px-3 py-1 bg-white/5 border border-white/10 text-gray-400 text-xs rounded-full"
              >
                {keyword}
              </span>
            ))}
          </div>

          {/* Content */}
          <div className="prose prose-invert prose-lg max-w-none">
            {article.content.split('\n\n').map((blok, index) => {
              if (blok.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-2xl font-bold text-white mt-10 mb-4">
                    {blok.slice(3)}
                  </h2>
                )
              }
              const baris = blok.split('\n')
              if (baris.every((b) => b.startsWith('- '))) {
                return (
                  <ul key={index} className="list-disc pl-6 text-gray-300 leading-relaxed mb-6 space-y-1">
                    {baris.map((b, i) => (
                      <li key={i}>{teksInline(b.slice(2))}</li>
                    ))}
                  </ul>
                )
              }
              return (
                <p key={index} className="text-gray-300 leading-relaxed mb-6">
                  {teksInline(blok)}
                </p>
              )
            })}
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 bg-gradient-to-r from-white/5 to-transparent border border-white/10 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              Butuh Bantuan dengan iPhone Anda?
            </h3>
            <p className="text-gray-400 mb-6">
              Konsultasi gratis dengan teknisi kami via WhatsApp. Kami siap membantu diagnosa dan memberikan estimasi biaya perbaikan.
            </p>
            <a
              href={`https://csbss.online/`}
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition"
            >
              <i className="fab fa-whatsapp text-xl" />
              Konsultasi Gratis via WhatsApp
            </a>
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="max-w-6xl mx-auto px-6 mt-16">
            <h2 className="text-2xl font-bold text-white mb-8">
              Artikel Terkait ({categoryLabels[article.category]})
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedArticles.map((related) => (
                <Link
                  key={related.id}
                  href={`/articles/${related.slug}`}
                  className="group block p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition"
                >
                  <h3 className="text-white font-semibold mb-2 group-hover:text-gray-300 transition line-clamp-2">
                    {related.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-3">
                    {related.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Similar Articles */}
        {similarArticles.length > 0 && (
          <section className="max-w-6xl mx-auto px-6 mt-12">
            <h2 className="text-2xl font-bold text-white mb-8">
              Artikel dengan Topik Serupa
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {similarArticles.map((similar) => (
                <Link
                  key={similar.id}
                  href={`/articles/${similar.slug}`}
                  className="group block p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition"
                >
                  <span className="inline-block px-2 py-0.5 bg-white/10 text-gray-400 text-xs rounded mb-3">
                    {categoryLabels[similar.category]}
                  </span>
                  <h3 className="text-white font-semibold mb-2 group-hover:text-gray-300 transition line-clamp-2">
                    {similar.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-2">
                    {similar.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back to All Articles */}
        <div className="max-w-6xl mx-auto px-6 mt-12 text-center">
          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            <i className="fas fa-arrow-left" />
            Kembali ke Semua Artikel
          </Link>
        </div>
      </main>

      <Footer />
    </>
  )
}
