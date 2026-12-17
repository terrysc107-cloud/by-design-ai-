import { ogCard } from '@/lib/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = "AIxDesign: AI systems and courses"

export default function Image() {
  return ogCard({
    eyebrow: "Philadelphia small businesses",
    title: "Get found. Never miss a call. Run lighter.",
    sub: "Websites, AI phone answering, reviews and automations, built and run for you.",
  })
}
