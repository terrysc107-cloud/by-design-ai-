import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

/**
 * One share-card template for every page (link previews in texts, LinkedIn,
 * Slack, X). Each route's opengraph-image.tsx calls ogCard with its own words
 * and, where the page has one, its hero image.
 *
 * File-based images matter here: a page that sets `openGraph` in its metadata
 * replaces the parent's openGraph wholesale, so a root image never reached
 * /education, /about or the blog posts. A route-level file always wins.
 */
export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

const INK = '#09111F'
const BLUE = '#2878FF'
const CYAN = '#73D7F3'

async function dataUrl(publicPath: string) {
  const buf = await readFile(join(process.cwd(), 'public', publicPath))
  const type = publicPath.endsWith('.png') ? 'image/png' : 'image/jpeg'
  return `data:${type};base64,${buf.toString('base64')}`
}

type Card = {
  eyebrow: string
  title: string
  sub?: string
  /** jpg/png under /public (satori can't read webp). Shown right, cropped 16:9. */
  image?: string
  /** Pixels to crop off the bottom of the image (hides slide footers). */
  imageCropBottom?: number
}

const font = (file: string) =>
  readFile(join(process.cwd(), 'node_modules/geist/dist/fonts/geist-sans', file))

export async function ogCard({ eyebrow, title, sub, image, imageCropBottom = 0 }: Card) {
  const [img, regular, bold] = await Promise.all([
    image ? dataUrl(image) : null,
    font('Geist-Regular.ttf'),
    font('Geist-Bold.ttf'),
  ])
  const long = title.length > 48
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: `linear-gradient(135deg, ${INK} 0%, #0E2145 100%)`,
          padding: 64,
          color: 'white',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, paddingRight: img ? 40 : 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <svg width="44" height="44" viewBox="0 0 64 64">
              <path
                d="M12 34h7l4-12 7 25 6-32 6 25 4-12 4 6h4"
                fill="none"
                stroke={CYAN}
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>aixdesign</div>
          </div>
          <div
            style={{
              marginTop: 48,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 4,
              color: CYAN,
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: img ? (long ? 48 : 60) : long ? 60 : 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>
          {sub ? (
            <div style={{ marginTop: 22, fontSize: 28, lineHeight: 1.35, color: '#B9C6DA' }}>{sub}</div>
          ) : null}
          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 56, height: 5, borderRadius: 3, background: BLUE }} />
            <div style={{ fontSize: 24, fontWeight: 700, color: 'white' }}>aixdesign.dev</div>
          </div>
        </div>
        {img ? (
          <div
            style={{
              display: 'flex',
              alignSelf: 'center',
              width: 520,
              height: 293 - Math.round((imageCropBottom * 520) / 1280),
              overflow: 'hidden',
              borderRadius: 18,
              border: '2px solid rgba(115,215,243,0.35)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.45)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt="" width={520} height={293} style={{ objectFit: 'cover', objectPosition: 'top' }} />
          </div>
        ) : null}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Geist', data: regular, weight: 400 },
        { name: 'Geist', data: bold, weight: 700 },
      ],
    },
  )
}
