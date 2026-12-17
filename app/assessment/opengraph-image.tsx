import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Free 2-minute needs check'

export default function Image() {
  return ogCard({
    eyebrow: 'Free · 2 minutes',
    title: 'Where is your business leaking time and customers?',
    sub: '10 quick questions. See your gaps, then book a free 15-minute call.',
  })
}
