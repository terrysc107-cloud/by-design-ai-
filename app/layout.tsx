import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider'
import OrganizationJsonLd from '@/components/seo/JsonLd'
import MetaPixel from '@/components/analytics/MetaPixel'

const SITE_URL = 'https://aixdesign.dev'
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'AIxDesign | AI, Web & Automation for Philadelphia Small Businesses',
  description:
    'Philadelphia-based. We build and run websites, AI phone answering, review management, local SEO and business automations for small businesses.',
  applicationName: 'AIxDesign',
  keywords: [
    'Philadelphia web design',
    'Philadelphia small business automation',
    'AI receptionist Philadelphia',
    'review management Philadelphia',
    'local SEO Philadelphia',
    'Google Business Profile management',
    'custom app development Philadelphia',
    'South Jersey web design',
    'AI automation for small business',
    'AI training for small business',
  ],
  authors: [{ name: 'Terry — AIxDesign', url: SITE_URL }],
  creator: 'AIxDesign',
  publisher: 'AIxDesign',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'AIxDesign',
    title: 'AIxDesign | AI, Web & Automation for Philadelphia Small Businesses',
    description:
      'Websites, AI phone answering, reviews, local SEO and automations for Philadelphia small businesses. Built and run for you, on one monthly bill.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AIxDesign | AI, Web & Automation for Philadelphia Small Businesses',
    description: 'AI, web and automation for Philadelphia small businesses.',
    creator: '@aixdesign',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // Set GOOGLE_SITE_VERIFICATION in Vercel env to the token from Search Console
  // (Add property → HTML tag method). Omitted automatically when unset.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="font-sans bg-paper text-ink antialiased">
        <OrganizationJsonLd />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <MetaPixel />
        <Analytics />
        <SpeedInsights />
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  )
}
