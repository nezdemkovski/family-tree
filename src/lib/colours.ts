export enum Colour {
  Red = 'red',
  Blue = 'blue',
  Black = 'black',
  Green = 'green',
  Violet = 'violet',
  Ochre = 'ochre',
}

export type ColourClasses = { text: string; field: string; stroke: string; border: string }

/** To add a colour, add it to index.css too. The class names are written in full for Tailwind to find them. */
export const colours: Record<Colour, ColourClasses> = {
  [Colour.Red]: { text: 'text-red', field: 'bg-field-red', stroke: 'stroke-red', border: 'border-red' },
  [Colour.Blue]: { text: 'text-blue', field: 'bg-field-blue', stroke: 'stroke-blue', border: 'border-blue' },
  [Colour.Black]: { text: 'text-black', field: 'bg-field-black', stroke: 'stroke-black', border: 'border-black' },
  [Colour.Green]: { text: 'text-green', field: 'bg-field-green', stroke: 'stroke-green', border: 'border-green' },
  [Colour.Violet]: { text: 'text-violet', field: 'bg-field-violet', stroke: 'stroke-violet', border: 'border-violet' },
  [Colour.Ochre]: { text: 'text-ochre', field: 'bg-field-ochre', stroke: 'stroke-ochre', border: 'border-ochre' },
}
