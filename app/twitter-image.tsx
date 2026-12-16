import { personalInfo } from '@/lib/config'
import { renderOgImage } from '@/lib/og-image'

export const alt = `${personalInfo.name}, ${personalInfo.title}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return renderOgImage({
    eyebrow: personalInfo.title,
    title: personalInfo.name,
    subtitle: personalInfo.about.description,
  })
}
