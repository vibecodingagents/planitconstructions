import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText as LexicalRichText,
} from '@payloadcms/richtext-lexical/react'

import { cn } from '@/utilities/cn'
import { docPath, type PreviewableCollection } from '@/utilities/previewPath'

const internalDocToHref = ({
  linkNode,
}: {
  linkNode: { fields: { doc?: { relationTo: string; value: unknown } | null } }
}): string => {
  const doc = linkNode.fields.doc
  if (!doc || typeof doc.value !== 'object' || doc.value === null) return '/'
  const slug = (doc.value as { slug?: string }).slug ?? ''
  return docPath(doc.relationTo as PreviewableCollection, slug)
}

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
})

type Props = {
  data: DefaultTypedEditorState | null | undefined
  className?: string
}

export function RichText({ data, className }: Props) {
  if (!data) return null
  return (
    <LexicalRichText
      data={data}
      converters={converters}
      className={cn(
        'prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-a:text-brand prose-strong:text-ink',
        className,
      )}
    />
  )
}
