import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "The Operator Signal newsletter"

export default function Image() {
  return ogCard({
    eyebrow: "The Operator Signal",
    title: "One useful AI move. Every week.",
    sub: "Free weekly newsletter from AIxDesign.",
  })
}
