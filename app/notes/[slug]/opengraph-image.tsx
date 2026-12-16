import { renderOgImage } from '@/lib/og-image'
import { formatNoteDate, getPostData, noteExists } from '@/lib/get-notes'

export const alt = 'Note by Tyler Kruer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!noteExists(slug)) {
    return renderOgImage({ eyebrow: 'Notes', title: 'Tyler Kruer' })
  }

  const { metadata } = getPostData(slug)
  const date = metadata.publishedAt ? ` · ${formatNoteDate(metadata.publishedAt)}` : ''
  return renderOgImage({
    eyebrow: `Notes${date}`,
    title: metadata.title ?? slug,
    subtitle: metadata.summary,
  })
}
