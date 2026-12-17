import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "AIxDesign: AI systems and courses"

export default function Image() {
  return ogCard({
    eyebrow: "AI systems \u00b7 AI courses",
    title: "Stop learning about AI. Start running on it.",
    sub: "Beginner course, free Chapter 1, and AI systems built for your business.",
  })
}
