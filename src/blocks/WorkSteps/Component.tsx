import { Media } from '@/components/Media'
import type { WorkStepsBlock as Props } from '@/payload-types'
import { SectionHeading } from '../SectionHeading'

export function WorkStepsBlock({ heading, steps }: Props) {
  if (!steps?.length) return null
  return (
    <section className="section container-site">
      <SectionHeading heading={heading} eyebrow="How we work" />
      <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.id} className="reveal flex flex-col rounded-2xl border border-line bg-white p-7">
            <div className="flex items-center justify-between">
              <span className="font-serif text-5xl text-brand/80">{step.number || String(i + 1).padStart(2, '0')}</span>
              {step.icon && typeof step.icon === 'object' && (
                <Media media={step.icon} size="thumbnail" sizes="56px" className="size-14 rounded-full" />
              )}
            </div>
            <h3 className="mt-6 text-2xl">{step.title}</h3>
            {step.description && <p className="mt-3 text-ink-soft">{step.description}</p>}
          </li>
        ))}
      </ol>
    </section>
  )
}
