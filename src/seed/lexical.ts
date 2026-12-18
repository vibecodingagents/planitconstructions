import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

/** Tiny builders for seeding Lexical rich text. */
type Node = Record<string, unknown>

const text = (value: string): Node => ({ type: 'text', text: value, format: 0, style: '', mode: 'normal', detail: 0, version: 1 })
const block = (type: string, children: Node[], extra: Node = {}): Node => ({
  type,
  children,
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
  ...extra,
})

export const p = (value: string): Node => block('paragraph', [text(value)], { textFormat: 0, textStyle: '' })
export const h2 = (value: string): Node => block('heading', [text(value)], { tag: 'h2' })
export const h3 = (value: string): Node => block('heading', [text(value)], { tag: 'h3' })
export const ul = (items: string[]): Node =>
  block(
    'list',
    items.map((item, i) => block('listitem', [text(item)], { value: i + 1 })),
    { listType: 'bullet', start: 1, tag: 'ul' },
  )

export const richText = (...children: Node[]): DefaultTypedEditorState =>
  ({ root: block('root', children) }) as unknown as DefaultTypedEditorState
