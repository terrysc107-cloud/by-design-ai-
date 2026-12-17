import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "Free Chapter 1 of AI Foundations"

export default function Image() {
  return ogCard({
    eyebrow: "Free \u00b7 AI Foundations",
    title: "Chapter 1, free.",
    sub: "What AI Actually Is: the full lesson video, plus 3 tested prompts. No coding.",
    image: "foundations/ch01-poster.jpg",
    imageCropBottom: 40,
  })
}
