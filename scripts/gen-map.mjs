import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
const topo = JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json'));
const land = feature(topo, topo.objects.land);
const W = 1000, H = 520;
const proj = geoNaturalEarth1().rotate([-20, 0]).fitExtent([[0, 0], [W, H]], { type: 'Sphere' });
const r = (s) => s.replace(/(\d+\.\d+)/g, (m) => (+m).toFixed(1));
const path = geoPath(proj);
const ports = {
  houston: [-95.0, 29.7], corpus: [-97.4, 27.8], rotterdam: [4.1, 51.95], ningbo: [121.9, 29.9], qingdao: [120.3, 36.07],
  rasTanura: [50.16, 26.64], fujairah: [56.36, 25.12], singapore: [103.8, 1.26], yanbu: [38.06, 24.09], bonny: [7.15, 4.42],
  sikka: [69.83, 22.43], ulsan: [129.38, 35.5], novorossiysk: [37.8, 44.7], primorsk: [28.6, 60.35], callao: [-77.15, -12.05],
  antofagasta: [-70.4, -23.65], santos: [-46.3, -23.96], capeTown: [18.4, -33.9], gibraltar: [-5.35, 36.1], suez: [32.55, 29.95],
  babElMandeb: [43.4, 12.6], hormuz: [56.4, 26.5], malacca: [100.4, 3.0], capeGoodHope: [18.5, -34.6],
};
const pp = Object.fromEntries(Object.entries(ports).map(([k, v]) => [k, proj(v).map((x) => +x.toFixed(1))]));
writeFileSync('map.json', JSON.stringify({ W, H, land: r(path(land)), sphere: r(path({ type: 'Sphere' })), graticule: r(path(geoGraticule10())), ports: pp }));
console.log(readFileSync('map.json').length);
const ROUTES = {
  'usgc-rotterdam': [[-95, 29.7], [-90, 26], [-84.5, 24.2], [-80.2, 25.2], [-77, 30], [-65, 38], [-45, 44], [-25, 47], [-8, 48.6], [-2, 49.8], [1.6, 50.8], [4.1, 51.95]],
  'usgc-ningbo-cape': [[-95, 29.7], [-90, 26], [-84.5, 24.2], [-80.2, 25.2], [-72, 24], [-50, 10], [-30, -5], [-5, -25], [18.5, -36.5], [35, -36], [60, -25], [85, -8], [95.5, 5.8], [100.4, 3.0], [104, 1.3], [108, 5], [114, 14], [119, 23], [121.9, 29.9]],
  'gulf-ningbo': [[50.16, 26.64], [53, 26.3], [56.4, 26.5], [58, 24], [62, 21], [75, 8], [85, 5.5], [95.5, 5.8], [100.4, 3.0], [104, 1.3], [108, 5], [114, 14], [119, 23], [121.9, 29.9]],
  'gulf-rotterdam-suez': [[50.16, 26.64], [56.4, 26.5], [58, 23], [55, 15], [45, 12], [43.4, 12.6], [39, 18], [34, 27], [32.55, 29.95], [32.3, 31.3], [25, 34], [12, 37.5], [-5.35, 36.1], [-9.5, 39], [-9.5, 44], [-5, 48.3], [1.6, 50.8], [4.1, 51.95]],
};
const routes = Object.fromEntries(Object.entries(ROUTES).map(([k, pts]) => [k, r(path({ type: 'LineString', coordinates: pts }))]));
const m = JSON.parse(readFileSync('map.json'));
writeFileSync('map.json', JSON.stringify({ ...m, routes }));
console.log('routes', Object.keys(routes));
