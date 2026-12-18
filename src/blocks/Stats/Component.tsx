import type { StatsBlock as Props } from '@/payload-types'

export function StatsBlock({ items }: Props) {
  if (!items?.length) return null
  return (
    <section className="container-site py-12 sm:py-16">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="reveal flex flex-col-reverse bg-sand p-6 sm:p-10">
            <dt className="mt-2 text-sm text-ink-muted sm:text-base">{item.label}</dt>
            <dd className="font-serif text-4xl text-brand sm:text-6xl">{item.number}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
