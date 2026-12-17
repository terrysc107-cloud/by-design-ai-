import { SERVICE_GROUPS } from '@/lib/services'

const SITE_URL = 'https://aixdesign.dev'

/**
 * Organization + ProfessionalService structured data for AIxDesign.
 * Service area only, no street address (Terry, 2026-12-17).
 * Rendered once in the root layout. Only includes facts we can stand behind
 * (per BRAND-KIT.md §14 — don't claim what we can't show). `sameAs` is left
 * out until the social profiles are live; add verified handles then.
 */
export default function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: 'AIxDesign',
    alternateName: 'aixdesign',
    url: SITE_URL,
    logo: `${SITE_URL}/brand/aixdesign-lockup.png`,
    image: `${SITE_URL}/opengraph-image`,
    description:
      'Philadelphia-based AI, web and automation studio for small businesses. We build and run websites, AI phone answering, review management, local SEO, custom apps and business automations on one monthly bill.',
    slogan: 'Get found. Never miss a call. Run lighter.',
    email: 'hello@aixdesign.dev',
    areaServed: [
      { '@type': 'City', name: 'Philadelphia' },
      { '@type': 'AdministrativeArea', name: 'Delaware County, PA' },
      { '@type': 'AdministrativeArea', name: 'Montgomery County, PA' },
      { '@type': 'AdministrativeArea', name: 'Bucks County, PA' },
      { '@type': 'AdministrativeArea', name: 'Chester County, PA' },
      { '@type': 'AdministrativeArea', name: 'South Jersey' },
    ],
    priceRange: '$$',
    knowsAbout: ['Web design', 'Local SEO', 'AI search visibility', 'Review management', 'AI phone receptionists', 'Business process automation', 'Custom web apps', 'AI training'],
    serviceType: SERVICE_GROUPS.flatMap(g => g.services.map(s => s.name)),
    founder: { '@type': 'Person', name: 'Terry' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'hello@aixdesign.dev',
      url: 'https://calendly.com/terrysc107/15-min-ai-discovery-call',
      availableLanguage: 'English',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
