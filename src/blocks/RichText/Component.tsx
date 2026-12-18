import { RichText } from '@/components/RichText'
import type { RichTextBlock as Props } from '@/payload-types'

export function RichTextBlock({ content }: Props) {
  return (
    <section className="container-site py-10 sm:py-14">
      <RichText data={content} className="mx-auto max-w-3xl" />
    </section>
  )
}
