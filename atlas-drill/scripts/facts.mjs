import { readdir, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const FACTS_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'facts');
export const FACTS_PER_PLACE = 3;
const MAX_FACT_LENGTH = 140;
const HIDDEN_SPAN = /\[\[([^\[\]]+)\]\]/g;
// Short aliases such as postal codes only count as a leak in their exact capitalisation.
const SHORT_ALIAS_LENGTH = 3;

// Countries share one fact set across the Europe, Southeast Asia and World maps.
const FACT_SOURCES = { us: 'us.json', jp: 'jp.json', eu: 'countries', sea: 'countries', world: 'countries' };

export async function loadFacts(mapId) {
  const source = join(FACTS_DIR, FACT_SOURCES[mapId]);
  if (source.endsWith('.json')) return JSON.parse(await readFile(source, 'utf8'));
  const files = (await readdir(source)).filter((file) => file.endsWith('.json')).sort();
  const merged = {};
  for (const file of files) Object.assign(merged, JSON.parse(await readFile(join(source, file), 'utf8')));
  return merged;
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function leaksName(visibleText, form) {
  if (/[^\x00-\x7f]/.test(form) && !/[a-z]/i.test(form)) return visibleText.includes(form);
  const flags = form.length <= SHORT_ALIAS_LENGTH ? 'u' : 'iu';
  return new RegExp(`(^|[^\\p{L}])${escapeRegExp(form)}($|[^\\p{L}])`, flags).test(visibleText);
}

// Returns readable problems; an empty list means the facts are safe to ship for these regions.
// `allowOtherPlaces` is for the shared country facts, which cover places beyond one regional map.
export function validateFacts(regions, factsById, { requireAll, allowOtherPlaces = false }) {
  const problems = [];
  const regionsById = new Map(regions.map((region) => [region.id, region]));
  for (const id of Object.keys(factsById)) {
    if (!allowOtherPlaces && !regionsById.has(id)) problems.push(`${id}: not a place on this map`);
  }
  for (const region of regions) {
    const facts = factsById[region.id];
    if (!facts) {
      if (requireAll) problems.push(`${region.id}: no facts`);
      continue;
    }
    if (!Array.isArray(facts) || facts.length !== FACTS_PER_PLACE) {
      problems.push(`${region.id}: needs exactly ${FACTS_PER_PLACE} facts`);
      continue;
    }
    facts.forEach((fact, index) => {
      const label = `${region.id} fact ${index + 1}`;
      if (typeof fact !== 'string') {
        problems.push(`${label}: not a string`);
        return;
      }
      const hiddenCount = [...fact.matchAll(HIDDEN_SPAN)].length;
      const visibleText = fact.replace(HIDDEN_SPAN, ' ');
      if (!hiddenCount) problems.push(`${label}: no [[hidden]] words`);
      if (/\[\[|\]\]/.test(visibleText)) problems.push(`${label}: unbalanced [[ ]]`);
      if (fact.replace(HIDDEN_SPAN, '$1').length > MAX_FACT_LENGTH) problems.push(`${label}: longer than ${MAX_FACT_LENGTH} characters`);
      for (const form of [region.name, ...region.aliases]) {
        if (leaksName(visibleText, form)) problems.push(`${label}: "${form}" is visible before the guess`);
      }
    });
  }
  return problems;
}
