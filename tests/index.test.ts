import { getGeohashBBox } from 'bbox-helper-functions';
import { decode, encode, neighbors } from 'ngeohash';
import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  isCoordInGeohash,
  isPointFeatureInGeohash,
  isPointGeometryInGeohash,
  randomCoordInGeohash,
  randomPointFeatureInGeohash,
  randomPointGeometryInGeohash,
} from '../src/index.ts';

const inputGeohash = 'ezyjmu';
const precision = inputGeohash.length;
const [inputNeighbor] = neighbors(inputGeohash);

afterEach(() => {
  vi.restoreAllMocks();
});

describe('random point generation', () => {
  test('randomCoordInGeohash returns a coordinate that encodes to the same geohash', () => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(0.25).mockReturnValueOnce(0.75);

    const [lon, lat] = randomCoordInGeohash(inputGeohash);

    expect(encode(lat, lon, precision)).toBe(inputGeohash);
    expect(isCoordInGeohash(lat, lon, inputGeohash)).toBe(true);
  });

  test('randomCoordInGeohash maps Math.random across each axis of the geohash bbox', () => {
    const [minLon, minLat, maxLon, maxLat] = getGeohashBBox(inputGeohash);

    vi.spyOn(Math, 'random').mockReturnValueOnce(0).mockReturnValueOnce(0);
    expect(randomCoordInGeohash(inputGeohash)).toEqual([minLon, minLat]);

    vi.spyOn(Math, 'random').mockReturnValueOnce(0.25).mockReturnValueOnce(0.75);
    expect(randomCoordInGeohash(inputGeohash)).toEqual([
      minLon + (maxLon - minLon) * 0.25,
      minLat + (maxLat - minLat) * 0.75,
    ]);
  });

  test('randomPointGeometryInGeohash returns a GeoJSON Point inside the geohash', () => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(0.3).mockReturnValueOnce(0.7);

    const point = randomPointGeometryInGeohash(inputGeohash);
    const [lon, lat] = point.coordinates;

    expect(point.type).toBe('Point');
    expect(encode(lat, lon, precision)).toBe(inputGeohash);
  });

  test('randomPointFeatureInGeohash returns a GeoJSON Feature with default empty properties', () => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(0.4).mockReturnValueOnce(0.6);

    const feature = randomPointFeatureInGeohash(inputGeohash);
    const [lon, lat] = feature.geometry.coordinates;

    expect(feature.type).toBe('Feature');
    expect(feature.geometry.type).toBe('Point');
    expect(feature.properties).toEqual({});
    expect(encode(lat, lon, precision)).toBe(inputGeohash);
  });

  test('randomPointFeatureInGeohash falls back to empty properties when given null', () => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(0.5).mockReturnValueOnce(0.5);

    const feature = randomPointFeatureInGeohash(inputGeohash, null);

    expect(feature.properties).toEqual({});
    expect(isPointFeatureInGeohash(feature, inputGeohash)).toBe(true);
  });

  test('randomPointFeatureInGeohash attaches custom properties', () => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(0.2).mockReturnValueOnce(0.8);

    const properties = { id: 1, name: 'sample' };
    const feature = randomPointFeatureInGeohash(inputGeohash, properties);

    expect(feature.properties).toEqual(properties);
    expect(isPointFeatureInGeohash(feature, inputGeohash)).toBe(true);
  });
});

describe('point in geohash checks', () => {
  test('isCoordInGeohash includes the geohash centroid', () => {
    const { latitude, longitude } = decode(inputGeohash);

    expect(isCoordInGeohash(latitude, longitude, inputGeohash)).toBe(true);
  });

  test('isCoordInGeohash includes the geohash borders', () => {
    const [minLon, minLat, maxLon, maxLat] = getGeohashBBox(inputGeohash);

    expect(isCoordInGeohash(minLat, minLon, inputGeohash)).toBe(true);
    expect(isCoordInGeohash(maxLat, maxLon, inputGeohash)).toBe(true);
  });

  test('isCoordInGeohash includes the shared neighbor border', () => {
    const [minLon, minLat] = getGeohashBBox(inputNeighbor);

    expect(isCoordInGeohash(minLat, minLon, inputGeohash)).toBe(true);
  });

  test('isCoordInGeohash returns false for a neighbor centroid', () => {
    const { latitude, longitude } = decode(inputNeighbor);

    expect(isCoordInGeohash(latitude, longitude, inputGeohash)).toBe(false);
  });

  test('isPointGeometryInGeohash matches coordinate inclusion', () => {
    const [minLon, minLat] = getGeohashBBox(inputGeohash);
    const { latitude: neighborLat, longitude: neighborLon } = decode(inputNeighbor);

    expect(
      isPointGeometryInGeohash(
        {
          type: 'Point',
          coordinates: [minLon, minLat],
        },
        inputGeohash
      )
    ).toBe(true);

    expect(
      isPointGeometryInGeohash(
        {
          type: 'Point',
          coordinates: [neighborLon, neighborLat],
        },
        inputGeohash
      )
    ).toBe(false);
  });

  test('isPointFeatureInGeohash matches coordinate inclusion', () => {
    const [minLon, minLat] = getGeohashBBox(inputGeohash);
    const { latitude: neighborLat, longitude: neighborLon } = decode(inputNeighbor);

    expect(
      isPointFeatureInGeohash(
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [minLon, minLat],
          },
          properties: {},
        },
        inputGeohash
      )
    ).toBe(true);

    expect(
      isPointFeatureInGeohash(
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [neighborLon, neighborLat],
          },
          properties: {},
        },
        inputGeohash
      )
    ).toBe(false);
  });
});
