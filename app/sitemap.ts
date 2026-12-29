import { MetadataRoute } from 'next'
import { articles } from '@/data/articles'
import { layanan } from '@/data/layanan'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://serviceiphonelumajang.com'

  // Main pages
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/cek-garansi`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  // Dynamic article pages (individual URLs for each article)
  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: article.tanggal ? new Date(article.tanggal) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  // Halaman layanan
  const servicePages: MetadataRoute.Sitemap = layanan.map((l) => ({
    url: `${baseUrl}/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }))

  return [...mainPages, ...servicePages, ...articlePages]
}
