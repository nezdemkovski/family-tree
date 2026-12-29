# family-engine

Works out a family from two kinds of facts: who the parents are, and why we believe it. It has no dependencies and knows nothing about the site. Every label comes as a pair, `{ ru, en }`.

```ts
import { ClaimKind, createFamily, Sex, Status } from 'family-engine'

const family = createFamily({
	root: 'me',
	people: { me: { sex: Sex.Male }, mum: { sex: Sex.Female }, gran: { sex: Sex.Female } },
	unions: [
		{ parents: ['mum'], children: ['me'] },
		{ parents: ['gran'], children: ['mum'] },
	],
	evidence: [{ kind: ClaimKind.Parents, parents: ['gran'], child: 'mum', status: Status.Likely }],
})

family.kinshipOf('gran', 'me')
// { label: { ru: 'вероятно, бабушка', en: 'probably grandmother' }, path: ['gran', 'mum', 'me'] }
```

## What `createFamily` returns

| Function | Result |
| --- | --- |
| `kinshipOf(a, b)` | What `a` is to `b`, and the people between them |
| `closeKinOf(id)` | Parents, siblings, partners, children and stepfamily |
| `parentsOf(id)` | All parents, adoptive ones included |
| `mainParentsOf(id)` | The parents the tree follows: birth parents when they are known |
| `partnersOf(id)` | Husbands and wives, former ones included |
| `isDirect(id)` | Whether the person is the root or an ancestor of the root |
| `statusOf(id)`, `linkStatus(parent, child)` | How well a person or a link is known |
| `layout(halfWidth)` | A place for everyone, and the branches between them |

The ids can be any strings. An enum of ids catches typos.

A union can be `divorced` and can list `adopted` children. A second marriage is a second union.

## Dates

Dates are strings in [EDTF](https://www.loc.gov/standards/datetime/), such as `1912-05-08` or `1870~`. `yearLabel`, `dayLabel` and `lifeLabel` turn them into text. `lifeEvents` makes timeline events from a birth and a death.

## GEDCOM

`family-engine/gedcom` is a separate entry, so a page can load it only when someone asks for the file. `toGedcom` writes GEDCOM 5.5.1 and `readGedcom` reads it back into people and unions.

## Files

| File | What it holds |
| --- | --- |
| `family.ts` | `createFamily`, which joins the parts below |
| `graph.ts` | Parents, children, partners and the closest path between two people |
| `words.ts` | Kinship terms in both languages |
| `kinship.ts` | Turns a path into words |
| `evidence.ts` | How certain each link is |
| `layout.ts` | Places and branches |
| `date.ts`, `life.ts` | Dates and lifetimes |
| `gedcom/` | Reading and writing GEDCOM |
