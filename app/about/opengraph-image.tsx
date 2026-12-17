import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "About Terry Scott"

export default function Image() {
  return ogCard({
    eyebrow: "About",
    title: "Terry Scott, founder of AIxDesign",
    sub: "Healthcare operations leader who builds practical AI systems.",
  })
}
