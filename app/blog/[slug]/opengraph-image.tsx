import { ogCard } from '@/lib/og'
import { getPost, getPostSlugs } from '@/lib/blog'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'AIxDesign blog post'

export function generateStaticParams() {
  return getPostSlugs().map(slug => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return ogCard({ eyebrow: 'AIxDesign blog', title: getPost(slug)?.title ?? 'AIxDesign blog' })
}
