import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import NewsletterSignup from '@/components/sections/NewsletterSignup'
import FoundationsPromo from '@/components/sections/FoundationsPromo'
import FiveThingsVideo from '@/components/ui/FiveThingsVideo'
import { getPost, getPostSlugs, formatDate } from '@/lib/blog'

const SITE_URL = 'https://aixdesign.dev'

export const dynamicParams = false

export function generateStaticParams() {
  return getPostSlugs().map(slug => ({ slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const post = getPost(params.slug)
  if (!post) return {}
  const url = `${SITE_URL}/blog/${post.slug}`
  return {
    title: `${post.title} | AIxDesign`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

// Theme-matched MDX element styling (no typography plugin needed).
const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl font-semibold text-ink tracking-tight mt-12 mb-4" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl font-semibold text-ink tracking-tight mt-8 mb-3" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-ink/80 text-base leading-relaxed mb-5" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-blue underline underline-offset-2 hover:text-ink transition-colors" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc pl-6 space-y-2 mb-5 text-ink/80 text-base leading-relaxed" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal pl-6 space-y-2 mb-5 text-ink/80 text-base leading-relaxed" {...props} />
  ),
  li: (props: React.LiHTMLAttributes<HTMLLIElement>) => <li className="pl-1" {...props} />,
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="text-ink font-semibold" {...props} />
  ),
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-2 border-blue/50 pl-5 italic text-slate my-6" {...props} />
  ),
  /* Components a post can use by name. Everything here is a real component
     rather than raw markup in the MDX, so a post cannot go stale against the
     asset it embeds. */
  FiveThingsVideo: (props: React.ComponentProps<typeof FiveThingsVideo>) => (
    <FiveThingsVideo className="my-8" {...props} />
  ),
}

export default async function BlogPost(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const post = getPost(params.slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: 'AIxDesign', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'AIxDesign', url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    keywords: post.tags.join(', '),
  }

  return (
    <main className="relative min-h-screen bg-paper overflow-x-hidden">
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="section pt-32 md:pt-40">
        <div className="max-w-2xl mx-auto">
          <Link href="/blog" className="text-slate text-sm hover:text-blue transition-colors">
            ← All posts
          </Link>

          <p className="text-slate text-xs tracking-wide uppercase mt-8">
            {formatDate(post.date)} · {post.author}
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-ink tracking-tight leading-tight mt-3">
            {post.title}
          </h1>
          <p className="text-slate text-lg leading-relaxed mt-4">{post.description}</p>

          <div className="mt-10 border-t border-silver pt-10">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>

          <FoundationsPromo placement={`blog_${post.slug}`} className="mt-16" />

          <div className="mt-8">
            <NewsletterSignup source="blog" theme="light" />
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
