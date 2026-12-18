import type { ReactNode } from 'react'

import { Breadcrumbs, type Crumb } from './Breadcrumbs'

type Props = { title: string; intro?: ReactNode; crumbs: Crumb[]; eyebrow?: string }

/** Title band used at the top of every inner page. */
export function PageHeader({ title, intro, crumbs, eyebrow }: Props) {
  return (
    <header className="container-site pb-10 pt-10 sm:pb-14 sm:pt-16">
      <Breadcrumbs items={crumbs} />
      {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
      <h1 className="heading-xl mt-3 max-w-4xl">{title}</h1>
      {intro && <div className="mt-5 max-w-2xl text-lg text-ink-soft">{intro}</div>}
    </header>
  )
}
