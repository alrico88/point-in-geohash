import { type BBox, getGeohashBBox } from 'bbox-helper-functions';
import type { Feature, GeoJSONProperties, Point } from './geojson.ts';

function coordInBBox(bbox: BBox): [number, number] {
  return [
    Math.random() * (bbox[2] - bbox[0]) + bbox[0],
    Math.random() * (bbox[3] - bbox[1]) + bbox[1],
  ];
}

/**
 * Returns a random `[longitude, latitude]` coordinate inside a geohash.
 */
export function randomCoordInGeohash(geohash: string): [number, number] {
  return coordInBBox(getGeohashBBox(geohash));
}

/**
 * Returns a random GeoJSON Point Geometry inside a geohash.
 */
export function randomPointGeometryInGeohash(geohash: string): Point {
  return {
    type: 'Point',
    coordinates: randomCoordInGeohash(geohash),
  };
}

/**
 * Returns a random GeoJSON Point Feature inside a geohash.
 */
export function randomPointFeatureInGeohash(
  geohash: string,
  properties?: GeoJSONProperties | null
): Feature<Point> {
  return {
    type: 'Feature',
    geometry: randomPointGeometryInGeohash(geohash),
    properties: properties ?? {},
  };
}
