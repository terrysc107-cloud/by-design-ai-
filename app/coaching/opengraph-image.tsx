import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "Work with AIxDesign"

export default function Image() {
  return ogCard({
    eyebrow: "Work with AIxDesign",
    title: "AI systems built into how your business runs.",
    sub: "Diagnose, design, build, run.",
  })
}
