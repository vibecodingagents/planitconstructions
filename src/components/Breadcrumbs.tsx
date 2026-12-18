import Link from 'next/link'

import { absoluteURL } from '@/utilities/url'
import { JsonLd } from './JsonLd'

export type Crumb = { label: string; href: string }

/** Visible breadcrumb trail plus BreadcrumbList JSON-LD. "Home" is added automatically. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ label: 'Home', href: '/' }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {trail.map((crumb, i) => (
            <li key={crumb.href} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === trail.length - 1 ? (
                <span aria-current="page" className="text-ink-soft">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="hover:text-brand">{crumb.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: trail.map((crumb, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: crumb.label,
            item: absoluteURL(crumb.href),
          })),
        }}
      />
    </>
  )
}
