# Nezdemkovski family tree

The family of my mother's parents, told through documents: the Skrynytsia, Nezdemkovski and Serooki families from central Ukraine, from a wedding in 1794 to the present day.

The page looks like a rushnyk, a Ukrainian embroidered towel. Every line, flower and coastline is drawn in cross-stitch. The interface and the texts are in Russian, for the family who reads them.

**[Open the site](https://nezdemkovski.github.io/nezdemkovski-family-tree/)**

![The cross-stitched family tree](docs/tree.jpg)

## What is on the page

- **Family tree.** Click a flower to open a person: relatives, dates, scans and sources. The flower shows how certain we are: full, open or barely stitched.
- **Three families.** A short story of each line.
- **Map.** The home villages and the long way to Prague, Austria and Kazakhstan.
- **Timeline.** Dated events since 1794.
- **Photos and scans.** Portraits and archive records. Many open as a whole page of the original book.
- **Evidence.** What each family link rests on, and how reliable it is.
- **Open questions.** What to ask, where sources disagree, and where we searched and found nothing.

![The cross-stitched map](docs/map.jpg)

## Running it

You need [Bun](https://bun.sh).

```bash
bun install
bun dev        # development server
bun run build  # static site in dist/
bun run lint
```

`dist/` is plain static files with relative paths, so it works on any hosting, at a domain root or in a subfolder. The page asks search engines not to index it.

Every push to `master` is built and published to GitHub Pages by `.github/workflows/pages.yml`.

Built with React, TypeScript, Vite and Tailwind CSS 4.

## Editing the content

All content lives in `src/data`, apart from the markup.

| File | What it holds |
| --- | --- |
| `people.ts` | People, their place on the tree (`x`, `generation`) and who is whose parent (`unions`) |
| `events.ts` | Timeline |
| `stories.ts` | The three family stories |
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

## How certainty is marked

- **Confirmed:** several independent sources agree.
- **Document:** one record says it directly.
- **Family memory:** known from my mother's stories.
- **Likely** and **hypothesis:** a good or a possible version without direct proof.
- **Open:** not settled yet.

"Not found" means "not seen on the pages we looked through". A single entry could have been missed.

## Sources and rights

Records come from the state archives of the Kirovohrad, Odesa and Poltava regions, FamilySearch, and the Russian military archives and memorial sites. Each one is cited on the page. Scans and photographs belong to their archives and owners and are shown here for family research. Map data is from [Natural Earth](https://www.naturalearthdata.com), in the public domain.

For living relatives, only a name or a relationship is given.
