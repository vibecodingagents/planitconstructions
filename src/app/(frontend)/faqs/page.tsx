import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { faqCategoryOptions } from '@/collections/FAQs'
import { JsonLd } from '@/components/JsonLd'
import { PageHeader } from '@/components/PageHeader'
import { RichText } from '@/components/RichText'
import { getListingPage, listingMetadata } from '@/lib/listing'
import { getFAQs } from '@/lib/payload'
import { lexicalToPlainText } from '@/utilities/lexical'

export const generateMetadata = (): Promise<Metadata> => listingMetadata('faqs', 'FAQs')

export default async function FAQsPage() {
  const [page, faqs] = await Promise.all([getListingPage('faqs'), getFAQs()])
  const title = page?.title ?? 'FAQs'
  const groups = faqCategoryOptions
    .map((category) => ({ ...category, faqs: faqs.filter((faq) => faq.category === category.value) }))
    .filter((group) => group.faqs.length > 0)

  return (
    <>
      <PageHeader title={title} intro={page?.intro} crumbs={[{ label: title, href: '/faqs' }]} />
      <section className="container-site grid gap-12 pb-20 lg:grid-cols-[1fr_2.5fr]">
        <nav aria-label="FAQ categories" className="hidden lg:block">
          <ul className="sticky top-28 space-y-2">
            {groups.map((group) => (
              <li key={group.value}><a href={`#${group.value}`} className="text-ink-soft hover:text-brand">{group.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="space-y-14">
          {groups.map((group) => (
            <div key={group.value} id={group.value} className="scroll-mt-28">
              <h2 className="mb-4 text-3xl">{group.label}</h2>
              <div className="divide-y divide-line border-y border-line">
                {group.faqs.map((faq) => (
                  <details key={faq.id} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-xl">
                      {faq.question}
                      <span aria-hidden="true" className="mt-1 text-2xl leading-none text-brand transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <RichText data={faq.answer} className="prose-base mt-3 text-ink-soft" />
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <RenderBlocks blocks={page?.layout} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: lexicalToPlainText(faq.answer) },
          })),
        }}
      />
    </>
  )
}
