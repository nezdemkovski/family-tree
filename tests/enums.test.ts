import { expect, test } from 'bun:test'
import { Glob } from 'bun'
import ts from 'typescript'

const folders = ['src', 'packages/family-engine/src', 'scripts']
const files = folders.flatMap((dir) => [...new Glob(`${dir}/**/*.{ts,tsx,mjs}`).scanSync('.')])

const isText = (node: ts.Node) => ts.isStringLiteralLike(node) && node.text.trim() !== ''
const comparisons = [
  ts.SyntaxKind.EqualsEqualsEqualsToken,
  ts.SyntaxKind.ExclamationEqualsEqualsToken,
  ts.SyntaxKind.InKeyword,
]

/** A string that decides something: in a type, in a comparison or in a `case`. */
function isMagic(node: ts.Node): boolean {
  // I['person'] names a property, it is not a value
  if (ts.isLiteralTypeNode(node)) return isText(node.literal) && !ts.isIndexedAccessTypeNode(node.parent)
  if (ts.isCaseClause(node)) return isText(node.expression)
  if (!ts.isBinaryExpression(node) || !comparisons.includes(node.operatorToken.kind)) return false
  return (isText(node.left) || isText(node.right)) && !ts.isTypeOfExpression(node.left)
}

test('values with a meaning are enums', () => {
  expect(files.length).toBeGreaterThan(40)
  const found: string[] = []
  for (const file of files) {
    const source = ts.createSourceFile(file, ts.sys.readFile(file)!, ts.ScriptTarget.Latest, true)
    const visit = (node: ts.Node) => {
      if (isMagic(node)) {
        const { line } = source.getLineAndCharacterOfPosition(node.getStart())
        found.push(`${file}:${line + 1} ${node.getText()}`)
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
  }
  expect(found).toEqual([])
})
