import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "AIxDesign Blog"

export default function Image() {
  return ogCard({
    eyebrow: "Blog",
    title: "Practical AI, written by an operator.",
  })
}
