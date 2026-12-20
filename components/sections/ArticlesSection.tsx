'use client'

import { useState } from 'react'
import Link from 'next/link'
import { articles, type Article } from '@/data/articles'

const categories = [
  { key: 'all', label: 'Semua' },
  { key: 'layanan', label: 'Layanan' },
  { key: 'kerusakan', label: 'Kerusakan' },
  { key: 'model', label: 'Model iPhone' },
  { key: 'teknis', label: 'Teknis' },
  { key: 'harga', label: 'Harga Terbaru' },
  { key: 'wilayah', label: 'Kecamatan' },
]

function ArticleCard({ article }: { article: Article }) {
  return (
    <article
      id={article.slug}
      className="article-card scroll-mt-24 group"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <span className="keyword-tag">{article.category}</span>
        <span className="text-[10px] text-gray-500">#{article.id}</span>
      </div>

      <h3 className="text-lg font-bold text-white mb-3 leading-tight group-hover:text-gray-300 transition">
        {article.title}
      </h3>

      <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3">
        {article.excerpt}
      </p>

      {/* Keywords */}
      <div className="flex flex-wrap gap-1 mb-4">
        {article.keywords.slice(0, 3).map((keyword) => (
          <span key={keyword} className="text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded">
            {keyword}
          </span>
        ))}
      </div>

      {/* Link to full article */}
      <Link
        href={`/articles/${article.slug}`}
        className="text-sm text-white/70 hover:text-white transition-colors flex items-center gap-2"
      >
        <span>Baca Selengkapnya</span>
        <i className="fas fa-arrow-right text-xs" />
      </Link>
    </article>
  )
}

export default function ArticlesSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAll, setShowAll] = useState(false)

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory
    const matchesSearch = searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  // Show only first 12 articles initially for performance
  const displayedArticles = showAll ? filteredArticles : filteredArticles.slice(0, 12)

  return (
    <section id="articles" className="py-24 border-t border-white/10" style={{ background: 'transparent' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="border border-white/30 text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-widest">
            Knowledge Base
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6 mb-4">
            Panduan Service iPhone
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Kumpulan artikel lengkap tentang layanan, kerusakan, dan panduan service iPhone di Lumajang.
            Temukan solusi untuk semua masalah iPhone Anda.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-8">
          <div className="relative">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Cari artikel... (contoh: mati total, ganti lcd, iphone 13)"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setShowAll(true); }}
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => { setActiveCategory(cat.key); setShowAll(false); }}
              className={`category-filter ${activeCategory === cat.key ? 'active' : ''}`}
            >
              {cat.label}
              {cat.key !== 'all' && (
                <span className="ml-2 text-xs opacity-50">
                  ({articles.filter(a => a.category === cat.key).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="text-center mb-8">
          <p className="text-sm text-gray-500">
            Menampilkan {displayedArticles.length} dari {filteredArticles.length} artikel
          </p>
        </div>

        {/* Articles Grid */}
        <div className="articles-grid">
          {displayedArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {/* Show More Button */}
        {!showAll && filteredArticles.length > 12 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-semibold transition"
            >
              <span>Lihat Semua {filteredArticles.length} Artikel</span>
              <i className="fas fa-chevron-down" />
            </button>
          </div>
        )}

        {/* No Results */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <i className="fas fa-search text-4xl text-gray-600 mb-4" />
            <p className="text-gray-400">Tidak ada artikel yang cocok dengan pencarian Anda.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); setShowAll(false); }}
              className="mt-4 text-white hover:underline"
            >
              Reset pencarian
            </button>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center glass-panel p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-white mb-4">
            Tidak Menemukan Solusi?
          </h3>
          <p className="text-gray-400 mb-6">
            Konsultasikan langsung dengan teknisi kami untuk diagnosa dan estimasi biaya gratis.
          </p>
          <a
            href="https://wa.me/6282334522055?text=Halo%20BSS,%20saya%20ingin%20konsultasi%20tentang%20iPhone%20saya..."
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition"
          >
            <i className="fab fa-whatsapp" />
            Konsultasi via WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
