import Link from 'next/link'

import { projectCategoryOptions } from '@/collections/Projects'
import { getProjects } from '@/lib/payload'
import type { Project } from '@/payload-types'
import { cn } from '@/utilities/cn'
import { ProjectCard } from './ProjectCard'

type Status = Project['status']
type Category = Project['category']

const isCategory = (value: unknown): value is Category =>
  projectCategoryOptions.some((option) => option.value === value)

export const parseCategory = (value: string | string[] | undefined): Category | undefined =>
  isCategory(value) ? value : undefined

export const parseStatus = (value: string | string[] | undefined): Status | undefined =>
  value === 'completed' || value === 'ongoing' ? value : undefined

/** URL for a filter combination. Ongoing projects live at /projects/ongoing. */
const filterHref = (status?: Status, category?: Category): string => {
  const base = status === 'ongoing' ? '/projects/ongoing' : '/projects'
  const params = new URLSearchParams()
  if (status === 'completed') params.set('status', status)
  if (category) params.set('category', category)
  const query = params.toString()
  return query ? `${base}?${query}` : base
}

function Chip({ href, active, children }: { href: string; active: boolean; children: string }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
        active ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink-soft hover:border-ink',
      )}
    >
      {children}
    </Link>
  )
}

/** Filterable project grid (status + category) shared by /projects and /projects/ongoing. */
export async function ProjectsListing({ status, category }: { status?: Status; category?: Category }) {
  const projects = await getProjects({ status, category })

  return (
    <section className="container-site pb-20">
      <div className="space-y-3">
        <nav aria-label="Filter by status" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
          <Chip href={filterHref(undefined, category)} active={!status}>All projects</Chip>
          <Chip href={filterHref('completed', category)} active={status === 'completed'}>Completed</Chip>
          <Chip href={filterHref('ongoing', category)} active={status === 'ongoing'}>Ongoing</Chip>
        </nav>
        <nav aria-label="Filter by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
          <Chip href={filterHref(status)} active={!category}>All types</Chip>
          {projectCategoryOptions.map((option) => (
            <Chip key={option.value} href={filterHref(status, option.value)} active={category === option.value}>
              {option.label}
            </Chip>
          ))}
        </nav>
      </div>

      <p className="mt-8 text-sm text-ink-muted" aria-live="polite">
        {projects.length} {projects.length === 1 ? 'project' : 'projects'}
      </p>
      {projects.length > 0 ? (
        <ul className="mt-4 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.id}><ProjectCard project={project} priority={i < 2} /></li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-2xl bg-white p-10 text-center text-ink-soft">
          No projects match these filters yet. <Link href="/projects" className="font-semibold text-brand">See all projects</Link>
        </p>
      )}
    </section>
  )
}
