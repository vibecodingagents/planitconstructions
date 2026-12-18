import Link from 'next/link'

import { Carousel } from '@/components/Carousel'
import { Icon } from '@/components/Icon'
import { ProjectCard } from '@/components/ProjectCard'
import { getProjects } from '@/lib/payload'
import type { Project, ProjectSliderBlock as Props } from '@/payload-types'
import { asDocs } from '@/utilities/doc'
import { SectionHeading } from '../SectionHeading'

export async function ProjectSliderBlock({ heading, source, projects }: Props) {
  const items: Project[] =
    source === 'manual'
      ? asDocs(projects).filter((project) => project._status === 'published')
      : await getProjects({ featured: true })
  if (!items.length) return null

  return (
    <section className="section overflow-hidden">
      <div className="container-site">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading heading={heading} eyebrow="Our work" />
          <Link href="/projects" className="mb-10 hidden shrink-0 items-center gap-2 font-semibold text-brand sm:mb-14 sm:inline-flex">
            All projects <Icon name="arrowRight" size={18} />
          </Link>
        </div>
        <Carousel label={heading ?? 'Projects'}>
          {items.map((project) => <ProjectCard key={project.id} project={project} />)}
        </Carousel>
      </div>
    </section>
  )
}
