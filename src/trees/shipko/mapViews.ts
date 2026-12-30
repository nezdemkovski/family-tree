import { MapView, type MapEdges } from '../../lib/geo'

/** Crimea with Melitopol, and everything from Berlin and Riga to the Kuban. After a change run `bun scripts/build-map.mjs`. */
export const mapViews: Record<MapView, MapEdges> = {
  [MapView.Home]: { west: 31.6, east: 39, north: 47 },
  [MapView.Far]: { west: 7.5, east: 47.7, north: 57.5 },
}
