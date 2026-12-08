import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { FACTS_DIR, validateFacts } from './facts.mjs';

// Usage: node scripts/check-facts.mjs <facts file relative to facts/> <map id>
// Checks one facts file against the places of an already built map, without rebuilding.
const [factsFile, mapId] = process.argv.slice(2);
if (!factsFile || !mapId) {
  console.error('usage: node scripts/check-facts.mjs <facts file> <map id>');
  process.exit(2);
}
const sandbox = { window: { ATLAS_MAP_DATA: {} } };
runInNewContext(await readFile(new URL(`../data/map-${mapId}.js`, import.meta.url), 'utf8'), sandbox);
const { regions } = sandbox.window.ATLAS_MAP_DATA[mapId];
const factsById = JSON.parse(await readFile(join(FACTS_DIR, factsFile), 'utf8'));
const problems = validateFacts(regions, factsById, { requireAll: false });
console.log(problems.length ? problems.join('\n') : `ok: ${Object.keys(factsById).length} places`);
process.exitCode = problems.length ? 1 : 0;
