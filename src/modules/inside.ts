import { getGeohashBBox, isPointInsideBBox } from 'bbox-helper-functions';
import type { Point, Feature } from './geojson.ts';

/**
 * Checks if a coordinate is inside a geohash.
 */
export function isCoordInGeohash(latitude: number, longitude: number, geohash: string): boolean {
  const asBBox = getGeohashBBox(geohash);

  return isPointInsideBBox({ latitude, longitude }, asBBox);
}

/**
 * Checks if a GeoJSON Point Geometry is inside a geohash.
 */
export function isPointGeometryInGeohash(pointGeom: Point, geohash: string): boolean {
  const [lon, lat] = pointGeom.coordinates;

  return isCoordInGeohash(lat, lon, geohash);
}

/**
 * Checks if a GeoJSON Point Feature is inside a geohash.
 */
export function isPointFeatureInGeohash(pointFeat: Feature<Point>, geohash: string): boolean {
  const [lon, lat] = pointFeat.geometry.coordinates;

  return isCoordInGeohash(lat, lon, geohash);
}
