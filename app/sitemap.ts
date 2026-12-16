import type { MetadataRoute } from 'next'
import { baseUrl } from '@/lib/config'
import { getAllPostsData } from '@/lib/get-notes'

export default function sitemap(): MetadataRoute.Sitemap {
  const notes = getAllPostsData().map((post) => ({
    url: `${baseUrl}/notes/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  const routes = ['', '/notes', '/about'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...notes]
}
