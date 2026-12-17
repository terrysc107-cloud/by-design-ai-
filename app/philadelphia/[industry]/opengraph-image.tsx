import { ogCard } from '@/lib/og'
import { INDUSTRIES, getIndustry } from '@/lib/industries'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'AIxDesign for Philadelphia small businesses'

export function generateStaticParams() {
  return INDUSTRIES.map(i => ({ industry: i.slug }))
}

export default async function Image({ params }: { params: Promise<{ industry: string }> }) {
  const industry = getIndustry((await params).industry)
  return ogCard({
    eyebrow: `Philadelphia ${industry?.audience ?? 'small businesses'}`,
    title: industry?.h1 ?? 'AI, web and automation',
    sub: 'Phone answering, reviews, websites and automations, built and run for you.',
  })
}
