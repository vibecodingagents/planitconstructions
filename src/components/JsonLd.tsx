type Props = { data: Record<string, unknown> }

/** Renders a JSON-LD script. `<` is escaped so CMS text cannot close the script tag. */
export function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
