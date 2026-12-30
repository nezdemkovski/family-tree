# Family tree

My family, told through documents. The tree grows from me. So far it holds my mother's side: the Skrynytsia, Nezdemkovskiy and Serooki families from central Ukraine, back to a wedding in 1794. My father's side, the Yakovlev family from near Omsk, goes back to 1899. My wife's family has [a tree of its own](https://nezdemkovski.github.io/family-tree/en/shipko/), with the Shipko and Shentyabin families of the Kerch Peninsula.

The page looks like a rushnyk, a Ukrainian embroidered towel. Every line, flower and coastline is drawn in cross-stitch. The page comes in Russian, the default, and in English.

**[Open the site in English](https://nezdemkovski.github.io/family-tree/en/)** · [На русском](https://nezdemkovski.github.io/family-tree/)

![The cross-stitched family tree](docs/tree.jpg)

## What is on the page

- **Family tree.** Click a flower to open a person: relatives, dates, scans and sources. The flower shows how certain we are: full, open or barely stitched, always of the same size.
  Every card has an address of its own, such as `?person=pavel`, to send as a link.
- **Family stories.** A short story of each line.
- **Map.** The home villages and the long way to Prague, Austria, Omsk and Kazakhstan.
- **Timeline.** Dated events since 1794.
- **Photos and scans.** Portraits and archive records. Many open as a whole page of the original book.
- **Evidence.** What each family link rests on, and how reliable it is.
- **Research.** Records to request, discrepancies between sources and the search log.

![The cross-stitched map](docs/map.jpg)

## Running it

You need [Bun](https://bun.sh).

```bash
bun install
bun dev        # development server, English at /en/
bun run build  # static site in dist/
bun run lint
bun test
```

`dist/` is plain static files with relative paths, so it works on any hosting, at a domain root or in a subfolder. The page asks search engines not to index it.

Every push to `master` is built and published to GitHub Pages by `.github/workflows/pages.yml`.

Built with React, TypeScript, Vite and Tailwind CSS 4.

## How the code is laid out

- `packages/family-engine` computes kinship, certainty, places on the tree, dates and GEDCOM. It is a package of its own and cannot import anything from the site. [Its README](packages/family-engine/README.md) describes the functions.
- `src/trees` holds the facts, a folder for each tree. A page loads only its own folder.
- `src/tree` gives the facts to the engine, puts the answers into the language of the page and sews the tree.
- `src/components` holds the page itself.

## Editing the content

Each tree has a folder in `src/trees` with its content, apart from the markup. Only `ids.ts`, `people.ts` and `index.ts` are required. The page leaves out the parts that have no content. Every text is a pair, `{ ru: '…', en: '…' }`, and the build fails if one language is missing. The words of the interface are in `src/i18n/ui.ts`.

| File | What it holds |
| --- | --- |
| `ids.ts` | Permanent names of people, sources, scans, places and families |
| `people.ts` | People, and who is whose parent (`unions`) |
| `outsiders.ts` | People named in the texts who are not on the tree, each with a short note |
| `events.ts` | Events told in full, each with its sources; births and deaths come from `people.ts`, their sources from `lifeSources` |
| `stories.ts` | Family stories. Each step refers to events or to births and deaths, and adds only what they do not say, or puts several of them into one sentence without the dates |
| `index.ts` | The title of the page, the root, and the families with their names and colours |
| `map.ts` | Places and routes on the map |
| `scans.ts` | Photos and scans |
| `evidence.ts` | Why each family link is believed, and how certain it is |
| `notes.ts` | Records to request and discrepancies |
| `searches.ts` | Where we have searched, what turned up and what is left. Check it before a new search |
| `sources.ts` | Sources, each under a permanent name |

Everything is referred to through enums, such as `PersonId.Ivan` or `SourceId.Reg1908Marriage2`, so a typo fails the build. The number of a source on the page is worked out from the order in `sources.ts`. `tests/enums.test.ts` keeps plain strings out of types and comparisons.

Mark a person as `mayBeLiving` to leave their dates out without calling them unknown.

Dates are written once, in [EDTF](https://www.loc.gov/standards/datetime/): `1912-05-08`, `1912-03`, `1870~` for about 1870, `1838/1842` for one of these years, `1821-02-06?` for probably. The labels in both languages, ages and the births and deaths on the timeline follow from them.

People in the texts are links, as in a wiki: `` `Их сын [Иван](${PersonId.Ivan}) женился` ``. Pointing at a name shows who it is, and a click opens the card. Link every name of a person on the tree, in both languages, and only when it is certain that this very person is meant. The page keeps the link only at the first mention in each part of the page and in each card, and shows the rest as plain text. People outside the tree, such as a husband or a namesake, are linked the same way through `OutsiderId`, and pointing at them shows their note from `outsiders.ts`. Add someone there when they come up in several places or need more explaining than the sentence gives; leave the rest as plain text. Titles of scans, stories and requests, names of places and everything else that `tests/links.test.ts` lists as plain cannot hold links.

Images are matched by file name, inside the folder of the tree:

- `images/scans/` holds the images listed in `scans.ts`, named after the value in `ScanId`.
- `images/pages/` holds the whole archive page for a scan with the same name.
- `images/faces/` holds the small portraits on the tree, named after the value in `PersonId`.

The embroidery is generated in `src/tree/cloth.ts` and `src/lib/embroidery.ts`. The sea, rivers and borders of the map are precomputed by `bun scripts/build-map.mjs`, which is only needed after changing the map edges in `mapViews.ts` of a tree.

### Adding people

The tree is computed. The only facts about kinship are in `unions` in `people.ts`: who the parents are and who their children are.

1. Add a name to `PersonId` in `ids.ts` and the person to `people`: name, dates, sex, family and a short text in both languages.
2. Add them to a union: `{ parents: [PersonId.Ivan, PersonId.Pelageya], children: [PersonId.Rodion] }`. Leave `children` empty for a couple without children on the tree. A second marriage is a second union. Mark `divorced: true` when a couple parted, and list adopted children in `adopted` as well as in `children`.
3. Say in `evidence.ts` why you believe the link, how certain it is and what the sources are. The flower on the tree, the card and the table of evidence all use it.
4. For a new family, add it to `Family` in `ids.ts`, and to `families` in `index.ts`. A new colour goes to `src/lib/colours.ts` and `src/index.css`.

Everything else follows from that:

- **Places** (`layout.ts` in the engine): ancestors above, descendants below, brothers and sisters on the outer side of each couple, partners of a second marriage on the other side. The cloth grows to fit.
- **Labels** (`label.ts`): the text under a flower, cut into lines. The longest line decides how much room a person gets, and the tallest label how high a generation is, so nothing is placed by hand. `tests/cloth.test.ts` checks that no text touches another or a thread, on our trees and on made-up families.
- **Kinship** (`kinship.ts` and `words.ts`): what anyone is to anyone else, in Russian and English, including cousins, relatives by marriage, former partners, half-, step- and adoptive family. The person card shows the chain of people between them.
- **Certainty** (`evidence.ts`): a chain is as reliable as its weakest link, so an ancestor behind a hypothesis is only a possible one.

`bun test` checks the terms, that no two people or branches overlap, and that the facts make sense: nobody dies before being born, parents are older than their children, events fall within a lifetime, and every link has evidence.

### Adding a tree

A family that married in can have a tree of its own, so that the facts do not mix. `src/trees/shipko` is an example.

1. Create a folder in `src/trees` with `ids.ts`, `people.ts`, `index.ts` and `main.ts`.
2. Add its address to `Page` in `src/lib/pages.ts`.
3. Add an `index.html` for each language, and list both in `vite.config.ts`.
4. On the first tree, give the person `page: Page.…`. A click then opens the new page in place of the card.
5. Add the tree to `tests/trees.ts`.

### GEDCOM

The page has a button that saves the whole tree as GEDCOM 5.5.1, with dates, sources, adoption, divorce and the grounds for each link. Our own data stays the main one, because GEDCOM has no place for two languages or for typed certainty.

To bring people in from another program:

```bash
bun run import family.ged
```

It finds the people we already have, lists dates that differ, and prints drafts of the new people and unions to paste into `people.ts`. It writes nothing by itself: names need an English spelling, links need evidence, and living people should agree to be published.

## How certainty is marked

- **Confirmed:** several independent sources agree.
- **Document:** one record says it directly.
- **Family memory:** known from relatives, not yet from a document.
- **Likely** and **hypothesis:** a good or a possible version without direct proof.
- **Open:** not settled yet.

The search goes on: a single entry could have been missed on the pages we have looked through.

## Sources and rights

Records come from the state archives of the Kirovohrad, Odesa and Poltava regions and of Crimea, FamilySearch, and the Russian military archives and memorial sites. Each one is cited on the page. Scans and photographs belong to their archives and owners and are shown here for family research. Map data is from [Natural Earth](https://www.naturalearthdata.com), in the public domain.

For living relatives, only the name, year of birth and relationship are given. Distant ones have `folded: true` in `people.ts`: the page leaves them out until the reader presses “Show all relatives” or opens a link to their card. This only tidies the page. Their data is still in the repository and in the files of the site.
