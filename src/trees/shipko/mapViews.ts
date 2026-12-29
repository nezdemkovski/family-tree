import { MapView, type MapEdges } from '../../lib/geo'

/** Crimea with Melitopol, and everything from Berlin to the Kuban. After a change run `bun scripts/build-map.mjs`. */
export const mapViews: Record<MapView, MapEdges> = {
  [MapView.Home]: { west: 31.6, east: 39, north: 47 },
  [MapView.Far]: { west: 9.5, east: 45, north: 56.3 },
}
