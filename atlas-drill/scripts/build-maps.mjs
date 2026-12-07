import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { feature, merge, neighbors } from 'topojson-client';
import { topology } from 'topojson-server';
import { presimplify, simplify, quantile, filter, filterWeight } from 'topojson-simplify';
import { geoPath, geoAzimuthalEqualArea, geoIdentity } from 'd3-geo';
import { geoProject } from 'd3-geo-projection';
import polylabel from 'polylabel';

const SOURCES = {
  us: 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-albers-10m.json',
  world: 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json',
  japan: 'https://raw.githubusercontent.com/dataofjapan/land/master/japan.geojson',
};
const CACHE_DIR = join(tmpdir(), 'atlas-drill-sources');
const OUTPUT_FILE = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'maps.js');

const PATH_DIGITS = 1;
// Regions smaller than this (square viewBox units) get a clickable marker so they can be found and tapped.
const SMALL_REGION_AREA = 200;
// Outlines are drawn a little past the viewBox and the game clips them at its edge, which hides the clip seams.
const OVERDRAW = 20;
const LABEL_PRECISION = 0.5;

const US_POSTAL_CODES = {
  Alabama: 'AL', Alaska: 'AK', Arizona: 'AZ', Arkansas: 'AR', California: 'CA', Colorado: 'CO',
  Connecticut: 'CT', Delaware: 'DE', Florida: 'FL', Georgia: 'GA', Hawaii: 'HI', Idaho: 'ID',
  Illinois: 'IL', Indiana: 'IN', Iowa: 'IA', Kansas: 'KS', Kentucky: 'KY', Louisiana: 'LA',
  Maine: 'ME', Maryland: 'MD', Massachusetts: 'MA', Michigan: 'MI', Minnesota: 'MN',
  Mississippi: 'MS', Missouri: 'MO', Montana: 'MT', Nebraska: 'NE', Nevada: 'NV',
  'New Hampshire': 'NH', 'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY',
  'North Carolina': 'NC', 'North Dakota': 'ND', Ohio: 'OH', Oklahoma: 'OK', Oregon: 'OR',
  Pennsylvania: 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC', 'South Dakota': 'SD',
  Tennessee: 'TN', Texas: 'TX', Utah: 'UT', Vermont: 'VT', Virginia: 'VA', Washington: 'WA',
  'West Virginia': 'WV', Wisconsin: 'WI', Wyoming: 'WY',
};

// Indexed by JIS prefecture code, which is the `id` property in the source data.
const JAPAN_PREFECTURE_NAMES = [
  null, 'Hokkaido', 'Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima', 'Ibaraki',
  'Tochigi', 'Gunma', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa', 'Niigata', 'Toyama', 'Ishikawa',
  'Fukui', 'Yamanashi', 'Nagano', 'Gifu', 'Shizuoka', 'Aichi', 'Mie', 'Shiga', 'Kyoto', 'Osaka',
  'Hyogo', 'Nara', 'Wakayama', 'Tottori', 'Shimane', 'Okayama', 'Hiroshima', 'Yamaguchi',
  'Tokushima', 'Kagawa', 'Ehime', 'Kochi', 'Fukuoka', 'Saga', 'Nagasaki', 'Kumamoto', 'Oita',
  'Miyazaki', 'Kagoshima', 'Okinawa',
];
const JAPAN_KANJI_SUFFIXES = ['都', '府', '県'];

// Source name -> display name and accepted alternatives. Cyprus also absorbs the separate "N. Cyprus" polygon.
const EUROPE_COUNTRIES = {
  Albania: [], Andorra: [], Austria: [], Belarus: [], Belgium: [],
  'Bosnia and Herz.': ['Bosnia and Herzegovina', 'Bosnia'], Bulgaria: [], Croatia: [], Cyprus: [],
  Czechia: ['Czech Republic'], Denmark: [], Estonia: [], Finland: [], France: [], Germany: [],
  Greece: ['Hellas'], Hungary: [], Iceland: [], Ireland: ['Republic of Ireland', 'Eire'], Italy: [],
  Kosovo: [], Latvia: [], Liechtenstein: [], Lithuania: [], Luxembourg: [],
  Macedonia: ['North Macedonia', 'Macedonia'], Malta: [], Moldova: [], Monaco: [], Montenegro: [],
  Netherlands: ['Netherlands', 'Holland', 'The Netherlands'], Norway: [], Poland: [], Portugal: [],
  Romania: [], Russia: ['Russian Federation'], 'San Marino': [], Serbia: [], Slovakia: [],
  Slovenia: [], Spain: [], Sweden: [], Switzerland: [], Ukraine: [],
  'United Kingdom': ['United Kingdom', 'UK', 'Britain', 'Great Britain'],
  Vatican: ['Vatican City', 'Vatican', 'Holy See'],
};
const EUROPE_DISPLAY_NAMES = {
  'Bosnia and Herz.': 'Bosnia and Herzegovina', Macedonia: 'North Macedonia', Vatican: 'Vatican City',
};
const EUROPE_CONTEXT_EXCLUDED = new Set(['N. Cyprus']);

async function loadSource(key) {
  await mkdir(CACHE_DIR, { recursive: true });
  const cachedFile = join(CACHE_DIR, `${key}.json`);
  if (!existsSync(cachedFile)) {
    const response = await fetch(SOURCES[key]);
    if (!response.ok) throw new Error(`Download failed for ${SOURCES[key]}: HTTP ${response.status}`);
    await writeFile(cachedFile, Buffer.from(await response.arrayBuffer()));
  }
  return JSON.parse(await readFile(cachedFile, 'utf8'));
}

function slugify(name) {
  return name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function ringArea(ring) {
  let doubledArea = 0;
  for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
    doubledArea += ring[previous][0] * ring[index][1] - ring[index][0] * ring[previous][1];
  }
  return Math.abs(doubledArea / 2);
}

function polygonsOf(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'Polygon') return [geometry.coordinates];
  if (geometry.type === 'MultiPolygon') return geometry.coordinates;
  return [];
}

// Planar geometry is already in viewBox units. Labels and markers come from the part inside the viewBox,
// while the drawn outline may extend past it so clip edges stay off screen.
function describeShape(name, visibleGeometry, drawnGeometry = visibleGeometry) {
  const planarPath = geoPath(null).digits(PATH_DIGITS);
  const polygons = polygonsOf(visibleGeometry).filter((polygon) => polygon.length && polygon[0].length > 3);
  if (!polygons.length) throw new Error(`${name} has no visible polygon; widen the map extent`);
  const largestPolygon = polygons.reduce((best, polygon) => (ringArea(polygon[0]) > ringArea(best[0]) ? polygon : best));
  const labelPoint = polylabel(largestPolygon, LABEL_PRECISION);
  const area = planarPath.area(visibleGeometry);
  return {
    d: planarPath(drawnGeometry),
    x: round(labelPoint[0]),
    y: round(labelPoint[1]),
    small: area < SMALL_REGION_AREA,
  };
}

function round(value) {
  return Math.round(value * 10) / 10;
}

function project(geometry, projection) {
  return geoProject({ type: 'Feature', properties: {}, geometry }, projection).geometry;
}

function neighborNames(geometries, namesByIndex) {
  return neighbors(geometries).map((indexes) => indexes.map((index) => namesByIndex[index]).filter(Boolean));
}

function finishMap(map) {
  map.regions.sort((first, second) => first.name.localeCompare(second.name));
  const knownNames = new Set(map.regions.map((region) => region.name));
  for (const region of map.regions) {
    region.borders = [...new Set(region.borders)].filter((name) => knownNames.has(name) && name !== region.name).sort();
  }
  return map;
}

async function buildUnitedStates() {
  const source = await loadSource('us');
  const geometries = source.objects.states.geometries;
  const names = geometries.map((geometry) => (US_POSTAL_CODES[geometry.properties.name] ? geometry.properties.name : null));
  const borders = neighborNames(geometries, names);
  const regions = [];
  geometries.forEach((geometry, index) => {
    const name = names[index];
    if (!name) return;
    const shape = describeShape(name, project(feature(source, geometry).geometry, geoIdentity()));
    regions.push({ id: slugify(name), name, aliases: [US_POSTAL_CODES[name]], borders: borders[index], ...shape });
  });
  return finishMap({
    id: 'us', title: 'United States', noun: 'state', nounPlural: 'states', startId: 'washington',
    width: 975, height: 610, context: [], insets: [], regions,
  });
}

async function buildEurope() {
  const source = await loadSource('world');
  const width = 1000;
  // Slightly beyond the outermost coasts, so no country touches the frame.
  const anchors = { type: 'MultiPoint', coordinates: [[-26, 63.3], [-10.5, 35.2], [14.4, 34.9], [24.5, 34.1], [35.5, 34.2], [48, 44], [55, 68.5], [28, 72], [-8, 70.5]] };
  const createProjection = () => geoAzimuthalEqualArea().rotate([-14, -53]).fitWidth(width, anchors);
  const height = Math.ceil(geoPath(createProjection()).bounds(anchors)[1][1]);
  const visibleProjection = createProjection().clipExtent([[0, 0], [width, height]]);
  const drawProjection = createProjection().clipExtent([[-OVERDRAW, -OVERDRAW], [width + OVERDRAW, height + OVERDRAW]]);

  const geometries = source.objects.countries.geometries;
  const names = geometries.map((geometry) => (geometry.properties.name in EUROPE_COUNTRIES ? geometry.properties.name : null));
  const displayName = (sourceName) => EUROPE_DISPLAY_NAMES[sourceName] ?? sourceName;
  const borders = neighborNames(geometries, names.map((name) => name && displayName(name)));

  const regions = [];
  const context = [];
  const contextPath = geoPath(drawProjection).digits(PATH_DIGITS);
  geometries.forEach((geometry, index) => {
    const sourceName = geometry.properties.name;
    if (!names[index]) {
      if (EUROPE_CONTEXT_EXCLUDED.has(sourceName)) return;
      const d = contextPath(feature(source, geometry));
      if (d) context.push(d);
      return;
    }
    const sphericalGeometry = sourceName === 'Cyprus'
      ? merge(source, geometries.filter((candidate) => ['Cyprus', 'N. Cyprus'].includes(candidate.properties.name)))
      : feature(source, geometry).geometry;
    const shape = describeShape(sourceName, project(sphericalGeometry, visibleProjection), project(sphericalGeometry, drawProjection));
    const name = displayName(sourceName);
    regions.push({ id: slugify(name), name, aliases: EUROPE_COUNTRIES[sourceName], borders: borders[index], ...shape });
  });
  return finishMap({
    id: 'eu', title: 'Europe', noun: 'country', nounPlural: 'countries', startId: 'iceland',
    width, height, context, insets: [], regions,
  });
}

async function buildJapan() {
  const source = await loadSource('japan');
  const minimumIslandSteradians = 1e-7;
  let prefectureTopology = presimplify(topology({ prefectures: source }, 1e6));
  prefectureTopology = simplify(prefectureTopology, quantile(prefectureTopology, 0.04));
  prefectureTopology = filter(prefectureTopology, filterWeight(prefectureTopology, minimumIslandSteradians));
  const geometries = prefectureTopology.objects.prefectures.geometries;
  const names = geometries.map((geometry) => JAPAN_PREFECTURE_NAMES[geometry.properties.id]);
  const borders = neighborNames(geometries, names);

  const width = 1000;
  const height = 900;
  // Clicking anywhere in the inset counts as Okinawa, since its islands are too small to hit reliably.
  const insetBox = { x: 14, y: 14, w: 320, h: 180, regionId: 'okinawa' };
  const insetPadding = 16;
  const mainAnchors = { type: 'MultiPoint', coordinates: [[128.6, 30.3], [129.3, 34.7], [139.8, 33.0], [141.9, 45.6], [145.9, 43.4], [145.9, 42.9]] };
  const mainProjection = geoAzimuthalEqualArea().rotate([-137, -37])
    .fitExtent([[insetBox.x + insetBox.w * 0.55, 20], [width - 20, height - 20]], mainAnchors)
    .clipExtent([[0, 0], [width, height]]);

  const regions = [];
  geometries.forEach((geometry, index) => {
    const name = names[index];
    const sphericalGeometry = feature(prefectureTopology, geometry).geometry;
    const isOkinawa = name === 'Okinawa';
    const projection = isOkinawa
      ? geoAzimuthalEqualArea().rotate([-127, -26]).fitExtent(
        [[insetBox.x + insetPadding, insetBox.y + insetPadding], [insetBox.x + insetBox.w - insetPadding, insetBox.y + insetBox.h - insetPadding]],
        { type: 'Feature', geometry: sphericalGeometry, properties: {} },
      )
      : mainProjection;
    const shape = describeShape(name, project(sphericalGeometry, projection));
    const kanji = geometry.properties.nam_ja;
    const kanjiShort = JAPAN_KANJI_SUFFIXES.includes(kanji.at(-1)) ? kanji.slice(0, -1) : kanji;
    regions.push({
      id: slugify(name), name, sub: kanji, aliases: [kanji, kanjiShort],
      borders: isOkinawa ? [] : borders[index], ...shape,
    });
  });
  return finishMap({
    id: 'jp', title: 'Japan', noun: 'prefecture', nounPlural: 'prefectures', startId: 'hokkaido',
    width, height, context: [], insets: [insetBox], regions,
  });
}

const maps = [await buildUnitedStates(), await buildJapan(), await buildEurope()];
for (const map of maps) {
  const smallNames = map.regions.filter((region) => region.small).map((region) => region.name);
  console.log(`${map.id}: ${map.regions.length} regions, ${map.width}x${map.height}, markers: ${smallNames.join(', ') || 'none'}`);
}
const output = `window.ATLAS_MAPS = ${JSON.stringify(maps)};\n`;
await writeFile(OUTPUT_FILE, output);
console.log(`wrote ${OUTPUT_FILE} (${(output.length / 1024).toFixed(0)} KB)`);
