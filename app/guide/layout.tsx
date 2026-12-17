/**
 * NO <html> OR <body> HERE: only the root layout may emit them (a nested pair
 * broke hydration on every /guide page). Metadata lives on each page.
 */
export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
