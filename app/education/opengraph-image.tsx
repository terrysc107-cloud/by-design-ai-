import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "AIxDesign Education"

export default function Image() {
  return ogCard({
    eyebrow: "Education",
    title: "Learn to use AI for real work.",
    sub: "Start with AI Foundations: 12 chapters, $47, no coding.",
    image: "foundations/ch01-poster.jpg",
    imageCropBottom: 40,
  })
}
