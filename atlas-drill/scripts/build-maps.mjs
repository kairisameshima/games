import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { feature, merge, neighbors } from 'topojson-client';
import { topology } from 'topojson-server';
import { presimplify, simplify, quantile, filter, filterWeight, sphericalTriangleArea } from 'topojson-simplify';
import { geoArea, geoPath, geoAzimuthalEqualArea, geoIdentity, geoMercator, geoNaturalEarth1 } from 'd3-geo';
import { geoProject } from 'd3-geo-projection';
import polylabel from 'polylabel';
import { loadFacts, validateFacts } from './facts.mjs';

const SOURCES = {
  us: 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-albers-10m.json',
  countries: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson',
  japan: 'https://raw.githubusercontent.com/dataofjapan/land/master/japan.geojson',
};
const CACHE_DIR = join(tmpdir(), 'atlas-drill-sources');
const OUTPUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');

const PATH_DIGITS = 1;
// Regions smaller than this (square viewBox units) get a clickable marker so they can be found and tapped.
const SMALL_REGION_AREA = 200;
// Outlines are drawn a little past the viewBox and the game clips them at its edge, which hides the clip seams.
const OVERDRAW = 20;
const CONTENT_HASH_LENGTH = 10;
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

// world-atlas source name -> display name and accepted alternatives. Unlisted countries keep their source name.
const COUNTRY_NAMES = {
  'Antigua and Barb.': { name: 'Antigua and Barbuda' },
  'Bosnia and Herz.': { name: 'Bosnia and Herzegovina', aliases: ['Bosnia'] },
  Brunei: { aliases: ['Brunei Darussalam'] },
  'Cabo Verde': { aliases: ['Cape Verde'] },
  'Central African Rep.': { name: 'Central African Republic', aliases: ['CAR'] },
  Congo: { name: 'Republic of the Congo', aliases: ['Congo', 'Congo-Brazzaville'] },
  "Côte d'Ivoire": { aliases: ['Ivory Coast'] },
  Czechia: { aliases: ['Czech Republic'] },
  'Dem. Rep. Congo': { name: 'Democratic Republic of the Congo', aliases: ['DRC', 'DR Congo', 'Congo-Kinshasa'] },
  'Dominican Rep.': { name: 'Dominican Republic' },
  'Eq. Guinea': { name: 'Equatorial Guinea' },
  eSwatini: { name: 'Eswatini', aliases: ['Swaziland'] },
  Greece: { aliases: ['Hellas'] },
  Ireland: { aliases: ['Republic of Ireland', 'Eire'] },
  Laos: { aliases: ['Lao PDR'] },
  'North Macedonia': { aliases: ['Macedonia'] },
  'Marshall Is.': { name: 'Marshall Islands' },
  Micronesia: { aliases: ['Federated States of Micronesia'] },
  Myanmar: { aliases: ['Burma'] },
  Netherlands: { aliases: ['Holland'] },
  'North Korea': { aliases: ['DPRK'] },
  Russia: { aliases: ['Russian Federation'] },
  'S. Sudan': { name: 'South Sudan' },
  'São Tomé and Principe': { name: 'São Tomé and Príncipe' },
  'Solomon Is.': { name: 'Solomon Islands' },
  'St. Kitts and Nevis': { name: 'Saint Kitts and Nevis' },
  'St. Vin. and Gren.': { name: 'Saint Vincent and the Grenadines' },
  'Timor-Leste': { aliases: ['East Timor'] },
  Turkey: { aliases: ['Türkiye'] },
  'United Arab Emirates': { aliases: ['UAE'] },
  'United Kingdom': { aliases: ['UK', 'Britain', 'Great Britain'] },
  'United States of America': { name: 'United States', aliases: ['USA', 'US', 'America', 'United States of America'] },
  Vatican: { name: 'Vatican City', aliases: ['Vatican', 'Holy See'] },
  Vietnam: { aliases: ['Viet Nam'] },
};
// Separately drawn areas that belong to an internationally recognised country.
const MERGED_INTO = {
  'N. Cyprus': 'Cyprus', 'Cyprus U.N. Buffer Zone': 'Cyprus', Somaliland: 'Somalia', Baikonur: 'Kazakhstan',
  'USNB Guantanamo Bay': 'Cuba',
};

const EUROPE_COUNTRIES = [
  'Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herz.', 'Bulgaria', 'Croatia', 'Cyprus',
  'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Iceland', 'Ireland',
  'Italy', 'Kosovo', 'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'North Macedonia', 'Malta', 'Moldova',
  'Monaco', 'Montenegro', 'Netherlands', 'Norway', 'Poland', 'Portugal', 'Romania', 'Russia', 'San Marino',
  'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland', 'Ukraine', 'United Kingdom', 'Vatican',
];
const SOUTHEAST_ASIA_COUNTRIES = [
  'Brunei', 'Cambodia', 'Indonesia', 'Laos', 'Malaysia', 'Myanmar', 'Philippines', 'Singapore', 'Thailand',
  'Timor-Leste', 'Vietnam',
];
// Dependencies, disputed areas and Antarctica are drawn for context but not asked.
const WORLD_NON_COUNTRIES = new Set([
  'Akrotiri', 'American Samoa', 'Anguilla', 'Antarctica', 'Aruba', 'Ashmore and Cartier Is.', 'Bajo Nuevo Bank',
  'Bermuda', 'Bir Tawil', 'Br. Indian Ocean Ter.', 'Brazilian I.', 'British Virgin Is.', 'Cayman Is.', 'Clipperton I.',
  'Cook Is.', 'Coral Sea Is.', 'Curaçao', 'Dhekelia', 'Faeroe Is.', 'Falkland Is.', 'Fr. Polynesia',
  'Fr. S. Antarctic Lands', 'Gibraltar', 'Greenland', 'Guam', 'Guernsey', 'Heard I. and McDonald Is.', 'Hong Kong',
  'Indian Ocean Ter.', 'Isle of Man', 'Jersey', 'Macao', 'Montserrat', 'N. Mariana Is.', 'New Caledonia', 'Niue',
  'Norfolk Island', 'Pitcairn Is.', 'Puerto Rico', 'S. Geo. and the Is.', 'Saint Helena', 'Scarborough Reef',
  'Serranilla Bank', 'Siachen Glacier', 'Sint Maarten', 'Southern Patagonian Ice Field', 'Spratly Is.',
  'St-Barthélemy', 'St-Martin', 'St. Pierre and Miquelon', 'Turks and Caicos Is.', 'U.S. Minor Outlying Is.',
  'U.S. Virgin Is.', 'W. Sahara', 'Wallis and Futuna Is.', 'Åland',
]);
// 193 UN members plus Kosovo, Palestine, Taiwan and Vatican City.
const WORLD_COUNTRY_COUNT = 197;
const WORLD_FIT_EXCLUDED = new Set(['Antarctica', 'Fr. S. Antarctic Lands', 'Heard I. and McDonald Is.']);
const WORLD_SMALL_REGION_AREA = 30;
// Outline points are dropped when their triangle would cover less than this many screen pixels
// at the map's detail zoom, so each map keeps the detail it can show and no more.
const SIMPLIFY_AREA_PX = 0.5;
const WORLD_DETAIL_ZOOM = 8;
const REGION_DETAIL_ZOOM = 6;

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

let countryTopologyPromise = null;

// One shared, presimplified topology for every country map; each map then simplifies it to its own scale.
function loadCountryTopology() {
  countryTopologyPromise ??= loadSource('countries').then((collection) => presimplify(topology({
    countries: {
      type: 'FeatureCollection',
      features: collection.features.map((country) => ({ type: 'Feature', geometry: country.geometry, properties: { name: country.properties.NAME } })),
    },
  }, 1e6), sphericalTriangleArea));
  return countryTopologyPromise;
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

// A closed ring repeats its first point, so four points is the smallest real polygon (a triangle).
const MIN_RING_POINTS = 4;
// A simplified country whose area moved by more than this fraction lost its shape and keeps its full outline instead.
const MAX_SIMPLIFIED_AREA_CHANGE = 0.25;

// Simplification can shrink a tiny island to a ring of fewer than four points, which d3 may read as
// covering the whole globe. Those rings are removed; null means nothing drawable is left.
function dropCollapsedRings(geometry) {
  const polygons = polygonsOf(geometry)
    .filter((polygon) => polygon[0].length >= MIN_RING_POINTS)
    .map((polygon) => polygon.filter((ring) => ring.length >= MIN_RING_POINTS));
  return polygons.length ? { type: 'MultiPolygon', coordinates: polygons } : null;
}

function topologyGeometry(sourceTopology, parts) {
  return parts.length > 1 ? merge(sourceTopology, parts) : feature(sourceTopology, parts[0]).geometry;
}

// Planar geometry is already in viewBox units. Labels and markers come from the part inside the viewBox,
// while the drawn outline may extend past it so clip edges stay off screen.
function describeShape(name, visibleGeometry, { drawnGeometry = visibleGeometry, smallArea = SMALL_REGION_AREA } = {}) {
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
    small: area < smallArea,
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
  if (!map.regions.some((region) => region.id === map.startId)) throw new Error(`${map.id}: start region ${map.startId} does not exist`);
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
    id: 'us', title: 'United States', shortTitle: 'US States', noun: 'state', nounPlural: 'states', startId: 'washington',
    width: 975, height: 610, context: [], insets: [], regions,
  });
}

function countryDisplayName(sourceName) {
  return COUNTRY_NAMES[sourceName]?.name ?? sourceName;
}

function countryOwner(sourceName) {
  return MERGED_INTO[sourceName] ?? sourceName;
}

// Every Natural Earth country outside `countries` is drawn as dashed context.
async function buildCountryMap({ id, title, shortTitle, startId, countries, createProjection, fitTo, detailZoom, smallArea = SMALL_REGION_AREA }) {
  const fullTopology = await loadCountryTopology();
  const sourceNames = new Set(fullTopology.objects.countries.geometries.map((geometry) => geometry.properties.name));
  const missing = countries.filter((name) => !sourceNames.has(name));
  if (missing.length) throw new Error(`${id}: not in Natural Earth: ${missing.join(', ')}`);
  const asked = new Set(countries);

  const width = 1000;
  const fitObject = typeof fitTo === 'function' ? fitTo(fullTopology) : fitTo;
  // Resampling is off: the source is already dense, and resampling would put back points simplification removed.
  const fittedProjection = () => createProjection().precision(0).fitWidth(width, fitObject);
  const height = Math.ceil(geoPath(fittedProjection()).bounds(fitObject)[1][1]);
  const visibleProjection = fittedProjection().clipExtent([[0, 0], [width, height]]);
  const drawProjection = fittedProjection().clipExtent([[-OVERDRAW, -OVERDRAW], [width + OVERDRAW, height + OVERDRAW]]);
  // Projection scale is pixels per radian, so this converts the screen-pixel threshold into steradians.
  const pixelsPerRadian = visibleProjection.scale() * detailZoom;
  const source = simplify(fullTopology, SIMPLIFY_AREA_PX / (pixelsPerRadian * pixelsPerRadian));
  const geometries = source.objects.countries.geometries;

  const owners = geometries.map((geometry) => countryOwner(geometry.properties.name));
  const bordersByOwner = new Map(countries.map((name) => [name, new Set()]));
  neighbors(geometries).forEach((neighborIndexes, index) => {
    if (!asked.has(owners[index])) return;
    for (const neighborIndex of neighborIndexes) {
      if (asked.has(owners[neighborIndex])) bordersByOwner.get(owners[index]).add(countryDisplayName(owners[neighborIndex]));
    }
  });

  const contextPath = geoPath(drawProjection).digits(PATH_DIGITS);
  const context = geometries
    .filter((_, index) => !asked.has(owners[index]))
    .map((geometry) => dropCollapsedRings(feature(source, geometry).geometry))
    .filter(Boolean)
    .map((geometry) => contextPath(geometry))
    .filter(Boolean);
  const describe = (name, sphericalGeometry) => describeShape(name, project(sphericalGeometry, visibleProjection), {
    drawnGeometry: project(sphericalGeometry, drawProjection), smallArea,
  });
  const regions = countries.map((sourceName) => {
    const parts = geometries.filter((_, index) => owners[index] === sourceName);
    // A country too small to survive simplification, such as Vatican City, keeps its full outline.
    const fullGeometry = topologyGeometry(fullTopology, parts);
    const simplifiedGeometry = dropCollapsedRings(topologyGeometry(source, parts));
    const keepsShape = simplifiedGeometry && Math.abs(geoArea(simplifiedGeometry) / geoArea(fullGeometry) - 1) < MAX_SIMPLIFIED_AREA_CHANGE;
    const sphericalGeometry = keepsShape ? simplifiedGeometry : fullGeometry;
    const name = countryDisplayName(sourceName);
    if (!keepsShape) console.log(`${id}: ${name} kept at full detail`);
    return {
      id: slugify(name), name, aliases: COUNTRY_NAMES[sourceName]?.aliases ?? [],
      borders: [...bordersByOwner.get(sourceName)], ...describe(name, sphericalGeometry),
    };
  });
  return finishMap({
    id, title, shortTitle, noun: 'country', nounPlural: 'countries', startId,
    width, height, context, insets: [], regions,
  });
}

function buildEurope() {
  return buildCountryMap({
    id: 'eu', title: 'Europe', shortTitle: 'Europe', startId: 'iceland', countries: EUROPE_COUNTRIES,
    createProjection: () => geoAzimuthalEqualArea().rotate([-14, -53]),
    // Slightly beyond the outermost coasts, so no country touches the frame.
    fitTo: { type: 'MultiPoint', coordinates: [[-26, 63.3], [-10.5, 35.2], [14.4, 34.9], [24.5, 34.1], [35.5, 34.2], [48, 44], [55, 68.5], [28, 72], [-8, 70.5]] },
    detailZoom: REGION_DETAIL_ZOOM,
  });
}

function buildSoutheastAsia() {
  return buildCountryMap({
    id: 'sea', title: 'Southeast Asia', shortTitle: 'SE Asia', startId: 'myanmar', countries: SOUTHEAST_ASIA_COUNTRIES,
    createProjection: () => geoMercator(),
    fitTo: { type: 'MultiPoint', coordinates: [[91, 29], [142, 29], [91, -12], [142, -12]] },
    detailZoom: REGION_DETAIL_ZOOM,
  });
}

async function buildWorld() {
  const fullTopology = await loadCountryTopology();
  const countries = fullTopology.objects.countries.geometries
    .map((geometry) => geometry.properties.name)
    .filter((name) => !WORLD_NON_COUNTRIES.has(name) && !(name in MERGED_INTO));
  if (countries.length !== WORLD_COUNTRY_COUNT) throw new Error(`world: expected ${WORLD_COUNTRY_COUNT} countries, found ${countries.length}`);
  return buildCountryMap({
    id: 'world', title: 'World', shortTitle: 'World', startId: 'united-states', countries,
    // Centred on 11°E so the map edge runs through the Bering Strait instead of splitting Russia.
    createProjection: () => geoNaturalEarth1().rotate([-11, 0]),
    fitTo: (countryTopology) => ({
      type: 'FeatureCollection',
      features: countryTopology.objects.countries.geometries
        .filter((geometry) => !WORLD_FIT_EXCLUDED.has(geometry.properties.name))
        .map((geometry) => feature(countryTopology, geometry)),
    }),
    detailZoom: WORLD_DETAIL_ZOOM,
    smallArea: WORLD_SMALL_REGION_AREA,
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
    id: 'jp', title: 'Japan', shortTitle: 'Japan', noun: 'prefecture', nounPlural: 'prefectures', startId: 'hokkaido',
    width, height, context: [], insets: [insetBox], regions,
  });
}

const maps = [await buildUnitedStates(), await buildJapan(), await buildEurope(), await buildSoutheastAsia(), await buildWorld()];
const SHARED_COUNTRY_FACT_MAPS = new Set(['eu', 'sea']);
for (const map of maps) {
  const smallNames = map.regions.filter((region) => region.small).map((region) => region.name);
  console.log(`${map.id}: ${map.regions.length} regions, ${map.width}x${map.height}, ${smallNames.length} markers: ${smallNames.join(', ') || 'none'}`);
  const factsById = await loadFacts(map.id);
  const problems = validateFacts(map.regions, factsById, { requireAll: true, allowOtherPlaces: SHARED_COUNTRY_FACT_MAPS.has(map.id) });
  if (problems.length) throw new Error(`${map.id} fun facts:\n${problems.join('\n')}`);
  for (const region of map.regions) region.facts = factsById[region.id];
}
// A small index lists the maps; each map's outlines sit in their own file so the game only downloads the map in use.
// Each file's content hash goes in the index, so a browser never pairs a new game with a cached old map file.
const mapIndex = [];
for (const map of maps) {
  const output = `window.ATLAS_MAP_DATA[${JSON.stringify(map.id)}] = ${JSON.stringify(map)};\n`;
  await writeFile(join(OUTPUT_DIR, `map-${map.id}.js`), output);
  mapIndex.push({ id: map.id, title: map.title, shortTitle: map.shortTitle, version: createHash('sha256').update(output).digest('hex').slice(0, CONTENT_HASH_LENGTH) });
  console.log(`wrote data/map-${map.id}.js (${(output.length / 1024).toFixed(0)} KB)`);
}
await writeFile(join(OUTPUT_DIR, 'maps.js'), `window.ATLAS_MAP_INDEX = ${JSON.stringify(mapIndex)};\nwindow.ATLAS_MAP_DATA = {};\n`);
