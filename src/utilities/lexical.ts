type LexicalNode = { text?: string; children?: LexicalNode[]; type?: string }
type LexicalValue = { root: LexicalNode } | null | undefined

/** Plain text from a Lexical rich text value (for JSON-LD and meta descriptions). */
export const lexicalToPlainText = (value: LexicalValue): string => {
  const walk = (node: LexicalNode): string =>
    node.text ?? (node.children ?? []).map(walk).join(node.type === 'root' ? '\n' : '')
  return value ? walk(value.root).trim() : ''
}
