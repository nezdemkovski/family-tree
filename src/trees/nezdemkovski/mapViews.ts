import { MapView, type MapEdges } from '../../lib/geo'

/** After a change run `bun scripts/build-map.mjs`. */
export const mapViews: Record<MapView, MapEdges> = {
  [MapView.Home]: { west: 27.6, east: 38.2, north: 49.7 },
  [MapView.Far]: { west: 10, east: 81, north: 58 },
}
