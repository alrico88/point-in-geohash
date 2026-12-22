# point-in-geohash

Check if a coordinate or GeoJSON Point is inside a geohash, or generate a random coordinate or GeoJSON Point inside one.

## Installation

```bash
npm i point-in-geohash
```

Supports both ESM and CommonJS. Requires Node.js `>=24`.

## Usage

### ESM

```ts
import { isCoordInGeohash, randomCoordInGeohash } from 'point-in-geohash';

isCoordInGeohash(40.41693093, -3.703500156922617, 'ezjmgtx'); // true
randomCoordInGeohash('ezjmgtx'); // [-3.703500156922617, 40.41693093]
```

### CommonJS

```js
const { isCoordInGeohash, randomPointFeatureInGeohash } = require('point-in-geohash');

isCoordInGeohash(40.41693093, -3.703500156922617, 'ezjmgtx'); // true
randomPointFeatureInGeohash('ezjmgtx', { source: 'example' });
```

## API

### Types

- `GeoJSONProperties`: `Record<string, unknown>` (`{ [prop: string]: unknown }`)
- `Point`:
  ```ts
  interface Point {
    type: 'Point';
    coordinates: [number, number];
  }
  ```
- `Feature<T>`:
  ```ts
  interface Feature<T> {
    type: 'Feature';
    geometry: T;
    properties: GeoJSONProperties;
  }
  ```

### Geohash Checks

- `isCoordInGeohash(latitude, longitude, geohash)`: Returns `true` if the given `latitude` and `longitude` lie inside `geohash` (inclusive of its bounding box edges).
- `isPointGeometryInGeohash(pointGeom, geohash)`: Returns `true` if a GeoJSON `Point` geometry (`[longitude, latitude]`) is inside `geohash`.
- `isPointFeatureInGeohash(pointFeat, geohash)`: Returns `true` if a GeoJSON `Feature<Point>` is inside `geohash`.

### Random Points

- `randomCoordInGeohash(geohash)`: Returns a random `[longitude, latitude]` coordinate inside `geohash`.
- `randomPointGeometryInGeohash(geohash)`: Returns a random GeoJSON `Point` geometry inside `geohash`.
- `randomPointFeatureInGeohash(geohash, properties?)`: Returns a random GeoJSON `Feature<Point>` inside `geohash`, optionally embedding `properties` (defaults to `{}`).

## Development

```bash
bun install
bun run check
bun run coverage
bun run build
```

## License

MIT
