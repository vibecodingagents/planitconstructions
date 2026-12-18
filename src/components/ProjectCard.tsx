import Link from 'next/link'

import { projectCategoryOptions } from '@/collections/Projects'
import type { Project } from '@/payload-types'
import { Media } from './Media'

export const categoryLabel = (value: Project['category']): string =>
  projectCategoryOptions.find((option) => option.value === value)?.label ?? value

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const meta = [project.location, project.areaSqft ? `${project.areaSqft.toLocaleString('en-IN')} sq ft` : null, project.year]
    .filter(Boolean)
    .join(' · ')

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand-dark">
        <Media media={project.coverImage} size="card" fill priority={priority} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw" className="transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize text-ink">
          {project.status === 'ongoing' ? 'Ongoing' : 'Completed'} · {categoryLabel(project.category)}
        </span>
      </div>
      <h3 className="mt-4 text-2xl transition-colors group-hover:text-brand">{project.title}</h3>
      {meta && <p className="mt-1 text-sm text-ink-muted">{meta}</p>}
    </Link>
  )
}
