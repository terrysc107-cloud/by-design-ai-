import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FoundationsPromo from '@/components/sections/FoundationsPromo'

export const metadata = { title: 'Page not found | AIxDesign' }

export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <section className="section pt-32 md:pt-40">
        <div className="max-w-2xl mx-auto">
          <p className="text-blue text-[11px] tracking-[0.2em] uppercase font-semibold">404</p>
          <h1 className="text-ink text-4xl md:text-5xl font-semibold tracking-tight leading-tight mt-3">
            This page isn&apos;t here.
          </h1>
          <p className="text-slate text-lg leading-relaxed mt-4">
            It may have moved, or the link was mistyped.{' '}
            <Link href="/" className="text-blue underline underline-offset-4">Go to the homepage</Link>.
          </p>
          <FoundationsPromo placement="404" className="mt-12" />
        </div>
      </section>
      <Footer />
    </main>
  )
}
