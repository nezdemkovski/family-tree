/** Mercator: the same formula draws the map (scripts/build-map.mjs) and puts places on it. */
export const MAP_CELL = 5
export const MAP_COLS = 238
export const MAP_ROWS = 128

export enum MapView {
  Home = 'home',
  Far = 'far',
}
/** West and east edges and the latitude of the top edge. The bottom follows from the proportions. */
export type MapEdges = { west: number; east: number; north: number }

const mercator = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI

/** Longitude and latitude to a (fractional) cell of the cloth. */
export function toCell({ west, east, north }: MapEdges, lon: number, lat: number): [number, number] {
  const k = MAP_COLS / (east - west)
  return [(lon - west) * k, (mercator(north) - mercator(lat)) * k]
}
