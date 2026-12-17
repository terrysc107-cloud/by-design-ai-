import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "AI Foundations course"

export default function Image() {
  return ogCard({
    eyebrow: "Self-paced course \u00b7 $47",
    title: "AI Foundations",
    sub: "12 narrated chapters for beginners. No coding. Works in ChatGPT, Claude, or Gemini.",
    image: "foundations/ch01-poster.jpg",
    imageCropBottom: 40,
  })
}
