import type { MetadataRoute } from 'next'

const BASE = 'https://www.compare-price.web.id'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: BASE, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${BASE}/privasi`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
