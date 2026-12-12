// Membuat daratan peta dari Natural Earth (domain publik), tanpa batas negara.
// Proyeksi: x = (bujur + 12) * 10, y = (52 - lintang) * 10.
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoIdentity, geoPath } from 'd3-geo';

const topo = JSON.parse(readFileSync('node_modules/world-atlas/land-50m.json', 'utf8'));
const land = feature(topo, topo.objects.land);

const project = ([lon, lat]) => [(lon + 12) * 10, (52 - lat) * 10];
const walk = (c) => (typeof c[0] === 'number' ? project(c) : c.map(walk));
const polygons = land.features
  .flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates))
  // hanya poligon yang menyentuh wilayah peta
  .filter((p) => p[0].some(([lon, lat]) => lon > -20 && lon < 150 && lat > -20 && lat < 60))
  .map(walk);

const path = geoPath(geoIdentity().clipExtent([[0, 0], [1520, 640]])).digits(1);
const d = path({ type: 'MultiPolygon', coordinates: polygons });
writeFileSync(
  'public/peta-daratan.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1520 640"><path fill="#1f3150" stroke="#6f8f72" stroke-width="1" vector-effect="non-scaling-stroke" d="${d}"/></svg>\n`,
);
console.log(`peta-daratan.svg ${(d.length / 1024).toFixed(0)} KB`);
