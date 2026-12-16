import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

// Shared layout for the site's Open Graph and Twitter cards.
export function renderOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle?: string
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#0c0a09',
          color: '#fafaf9',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#a8a29e', letterSpacing: 1 }}>
          {eyebrow}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 40 ? 64 : 80,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: 'flex', fontSize: 34, color: '#d6d3d1', lineHeight: 1.3 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 28,
            color: '#a8a29e',
            borderTop: '2px solid #292524',
            paddingTop: 28,
          }}
        >
          <div style={{ display: 'flex' }}>Tyler Kruer</div>
          <div style={{ display: 'flex' }}>tkruer.com</div>
        </div>
      </div>
    ),
    ogSize,
  )
}
