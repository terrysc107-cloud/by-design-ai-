import type { Metadata } from 'next'
import HomePreviewExperience from './home-preview/HomePreviewExperience'
import { FAQ } from '@/lib/services'
import './home-preview/home-preview.css'

const TITLE = 'AI, Web Design & Automation for Philadelphia Small Businesses | AIxDesign'
const DESCRIPTION =
  'Philadelphia-based. We build and run websites, AI phone answering, review management, local SEO and business automations for small businesses, on one monthly bill.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://aixdesign.dev' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://aixdesign.dev',
    siteName: 'AIxDesign',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }} />
      <HomePreviewExperience />
    </>
  )
}
