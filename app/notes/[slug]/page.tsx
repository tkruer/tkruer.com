import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Redis } from '@upstash/redis'
import { Note } from '@/components/note'
import { JsonLd } from '@/components/json-ld'
import { baseUrl, personalInfo } from '@/lib/config'
import { getNoteSlugs, getPostData, noteExists } from '@/lib/get-notes'

type Props = { params: Promise<{ slug: string }> }

// Only the notes on disk exist; any other slug is a real 404.
export const dynamicParams = false

export function generateStaticParams() {
  return getNoteSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (!noteExists(slug)) notFound()

  const { metadata } = getPostData(slug)
  const path = `/notes/${slug}`
  return {
    title: metadata.title,
    description: metadata.summary,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      siteName: personalInfo.name,
      locale: 'en_US',
      title: metadata.title,
      description: metadata.summary,
      publishedTime: metadata.publishedAt,
      authors: [personalInfo.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: metadata.title,
      description: metadata.summary,
    },
  }
}

// Counts a view in Upstash Redis. A Redis outage shouldn't take the note down.
async function recordView(slug: string) {
  try {
    const redis = Redis.fromEnv()
    await redis.incr(`note:${slug}`)
  } catch (error) {
    console.error(`could not record a view for note:${slug}`, error)
  }
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params
  if (!noteExists(slug)) notFound()

  await recordView(slug)
  const { metadata } = getPostData(slug)

  return (
    <main>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: metadata.title,
          description: metadata.summary,
          datePublished: metadata.publishedAt,
          url: `${baseUrl}/notes/${slug}`,
          image: `${baseUrl}/notes/${slug}/opengraph-image`,
          author: { '@type': 'Person', name: personalInfo.name, url: baseUrl },
        }}
      />
      <Note note={slug} />
    </main>
  )
}
