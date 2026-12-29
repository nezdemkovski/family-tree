# Family tree

My family, told through documents. The tree grows from me. So far it holds my mother's side: the Skrynytsia, Nezdemkovski and Serooki families from central Ukraine, back to a wedding in 1794. My father's side, the Yakovlev family, has just begun.

The page looks like a rushnyk, a Ukrainian embroidered towel. Every line, flower and coastline is drawn in cross-stitch. The page comes in Russian, the default, and in English.

**[Open the site in English](https://nezdemkovski.github.io/nezdemkovski-family-tree/en/)** · [На русском](https://nezdemkovski.github.io/nezdemkovski-family-tree/)

![The cross-stitched family tree](docs/tree.jpg)

## What is on the page

- **Family tree.** Click a flower to open a person: relatives, dates, scans and sources. The flower shows how certain we are: full, open or barely stitched.
- **Family stories.** A short story of each line.
- **Map.** The home villages and the long way to Prague, Austria and Kazakhstan.
- **Timeline.** Dated events since 1794.
- **Photos and scans.** Portraits and archive records. Many open as a whole page of the original book.
- **Evidence.** What each family link rests on, and how reliable it is.
- **Open questions.** What to ask, where sources disagree, and where we have already searched.

![The cross-stitched map](docs/map.jpg)

## Running it

You need [Bun](https://bun.sh).

```bash
bun install
bun dev        # development server, English at /en/
bun run build  # static site in dist/
bun run lint
```

`dist/` is plain static files with relative paths, so it works on any hosting, at a domain root or in a subfolder. The page asks search engines not to index it.

Every push to `master` is built and published to GitHub Pages by `.github/workflows/pages.yml`.

Built with React, TypeScript, Vite and Tailwind CSS 4.

## Editing the content

All content lives in `src/data`, apart from the markup. Every text is a pair, `{ ru: '…', en: '…' }`, and the build fails if one language is missing. The words of the interface are in `src/i18n/ui.ts`.

| File | What it holds |
| --- | --- |
| `people.ts` | People, their place on the tree (`x`, `generation`) and who is whose parent (`unions`) |
| `events.ts` | Timeline |
| `stories.ts` | Family stories |
| `labels.ts` | Families with their names and colours, and the certainty labels |
| `places.ts` | Places and routes on the map |
| `scans.ts` | Photos and scans |
| `relations.ts` | Evidence for each family link |
| `notes.ts` | Questions, doubts and unsuccessful searches |
| `sources.ts` | Numbered sources |

A source is referred to by its position in `sources.ts`, so add new ones at the end.

Images are matched by file name:

- `src/assets/scans/` holds the images listed in `scans.ts`.
- `src/assets/pages/` holds the whole archive page for a scan with the same name.
- `src/assets/faces/` holds the small portraits on the tree, named after the person's key in `people.ts`.

The embroidery is generated in `src/lib/embroidery.ts`. The sea, rivers and borders of the map are precomputed by `bun scripts/build-map.mjs`, which is only needed after changing the map edges in `src/lib/geo.ts`.

### Adding another side of the family

1. Add each new family to `families` in `src/data/labels.ts`, and its colours to `src/index.css`.
2. Add the people to `people.ts`. Take `x` from the free columns to the left or right of the existing tree. Negative numbers work too: the cloth grows to fit.
3. Link them in `unions`. The Yakovlev family already starts on the left, with `papa` and his parents.
4. Add a story to `stories.ts`, and dates, places and scans as they turn up.

The filters, the map and the person cards pick up a new family on their own.

## How certainty is marked

- **Confirmed:** several independent sources agree.
- **Document:** one record says it directly.
- **Family memory:** known from relatives, not yet from a document.
- **Likely** and **hypothesis:** a good or a possible version without direct proof.
- **Open:** not settled yet.

The search goes on: a single entry could have been missed on the pages we have looked through.

## Sources and rights

Records come from the state archives of the Kirovohrad, Odesa and Poltava regions, FamilySearch, and the Russian military archives and memorial sites. Each one is cited on the page. Scans and photographs belong to their archives and owners and are shown here for family research. Map data is from [Natural Earth](https://www.naturalearthdata.com), in the public domain.

For living relatives, only the name, year of birth and relationship are given.
