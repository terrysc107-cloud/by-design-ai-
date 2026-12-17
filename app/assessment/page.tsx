import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AssessmentFlow from './AssessmentFlow'
import './assessment.css'

const TITLE = 'Free 2-Minute Needs Check for Philadelphia Small Businesses | AIxDesign'
const DESCRIPTION =
  'Answer 10 quick questions about calls, follow-up, reviews, your website and admin. See where your business is leaking time and customers, then book a free 15-minute call.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/assessment' },
  openGraph: { type: 'website', url: 'https://aixdesign.dev/assessment', siteName: 'AIxDesign', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function AssessmentPage() {
  return (
    <main className="as-page">
      <Header />
      <AssessmentFlow />
      <Footer />
    </main>
  )
}
