'use strict';

const MAP_INDEX = window.ATLAS_MAP_INDEX;
const MAP_DATA = window.ATLAS_MAP_DATA;
const SVG_NS = 'http://www.w3.org/2000/svg';
const STORAGE_PREFIX = 'atlas-drill:v1:';
const LAST_SESSION_KEY = `${STORAGE_PREFIX}last`;
const FACTS_HIDDEN_KEY = `${STORAGE_PREFIX}facts-hidden`;

// Leitner boxes: an item in box N comes back after REVIEW_INTERVALS[N] questions.
const REVIEW_INTERVALS = [2, 4, 7, 12, 25, 50];
const MAX_BOX = REVIEW_INTERVALS.length - 1;
const MASTERED_BOX = 4;
const SHAKY_BOX = 2;
const ALREADY_KNOWN_BOX = 3;
// New places are introduced only while fewer than this many are still shaky.
const MAX_SHAKY_ITEMS = 3;
const CHOICE_COUNT = 4;
const DISTRACTOR_POOL_SIZE = 6;
const NEAREST_LIST_SIZE = 10;
const QUIZ_MAX_WRONG_CLICKS = 3;
const ANSWER_SUFFIXES = ['prefecture', 'ken', 'fu', 'to', 'state'];

// Long enough for the correct-answer fill to finish sweeping before Learn moves on.
const CORRECT_ADVANCE_MS = 950;
const SWEEP_MS = 700;
// Lifts text for a small region above its marker circle, in marker radii.
const MARKER_TEXT_LIFT = 2.2;
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');
const FEEDBACK_ADVANCE_MS = 1800;
const WRONG_FLASH_MS = 900;
const TIMER_TICK_MS = 1000;

const ZOOM_STEP = 1.6;
const WHEEL_ZOOM_RATE = 0.0015;
const MIN_ZOOM = 1;
const MAX_ZOOM = 16;
const DRAG_THRESHOLD_PX = 5;
const KEYBOARD_VIEWPORT_RATIO = 0.8;
const MARKER_RADIUS_PX = 6;
const LABEL_SIZE_PX = 11;
const CALLOUT_SIZE_PX = 16;
const HALO_PX = 3.5;

const MODES = [
  { id: 'study', title: 'Study' },
  { id: 'learn', title: 'Learn' },
  { id: 'quiz', title: 'Quiz' },
];
const QUIZ_KINDS = [
  { id: 'find', title: 'Find on map' },
  { id: 'type', title: 'Type the name' },
];
const STUDY_LEVELS = [
  { mark: '○', title: 'not started' },
  { mark: '◔', title: 'learning' },
  { mark: '◑', title: 'almost' },
  { mark: '●', title: 'mastered' },
];

function svgElement(tag, attributes = {}) {
  const element = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
}

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }
  return items;
}

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function formatDuration(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`;
}

class MapView {
  constructor(host, tooltip, handlers) {
    this.host = host;
    this.tooltip = tooltip;
    this.handlers = handlers;
    this.pointers = new Map();
    this.gesture = null;
    this.sweepTimers = new Set();
    this.sweepCount = 0;
    new ResizeObserver(() => this.applyTransform()).observe(host);
  }

  load(map) {
    this.clearSweeps();
    this.map = map;
    this.view = { x: 0, y: 0, k: 1 };
    this.elementsById = new Map();
    this.labelsById = new Map();
    this.smallLabels = [];
    this.hoveredId = null;
    const svg = svgElement('svg', {
      viewBox: `0 0 ${map.width} ${map.height}`, class: 'map-svg', role: 'img', 'aria-label': `Map of ${map.title}`,
    });
    svg.append(this.buildDefs(map));
    this.viewport = svgElement('g');
    // Water covers only the map's own rectangle, so coasts cut at the map edge end at a visible frame.
    const water = svgElement('rect', { width: map.width, height: map.height, class: 'water' });
    const frame = svgElement('rect', { width: map.width, height: map.height, class: 'map-edge' });
    const contextLayer = svgElement('g', { 'clip-path': 'url(#map-clip)' });
    for (const d of map.context) contextLayer.append(svgElement('path', { d, class: 'context' }));
    const regionLayer = svgElement('g', { 'clip-path': 'url(#map-clip)' });
    for (const inset of map.insets) {
      regionLayer.append(svgElement('rect', { x: inset.x, y: inset.y, width: inset.w, height: inset.h, class: 'inset', 'data-id': inset.regionId }));
    }
    // Correct answers are painted here, above the regions, while their fill sweeps in.
    this.sweepLayer = svgElement('g', { 'clip-path': 'url(#map-clip)' });
    const markerLayer = svgElement('g');
    const labelLayer = svgElement('g', { class: 'label-layer' });
    this.markers = [];
    for (const region of map.regions) {
      const elements = [svgElement('path', { d: region.d, class: 'region', 'data-id': region.id })];
      regionLayer.append(elements[0]);
      if (region.small) {
        const marker = svgElement('circle', { cx: region.x, cy: region.y, class: 'region marker', 'data-id': region.id });
        markerLayer.append(marker);
        elements.push(marker);
        this.markers.push(marker);
      }
      const label = svgElement('text', { x: region.x, y: region.y, class: 'label', 'data-y': region.y });
      label.textContent = region.name;
      labelLayer.append(label);
      this.labelsById.set(region.id, label);
      if (region.small) this.smallLabels.push(label);
      this.elementsById.set(region.id, elements);
    }
    this.calloutLayer = svgElement('g', { class: 'callout-layer' });
    this.viewport.append(water, contextLayer, regionLayer, this.sweepLayer, markerLayer, labelLayer, this.calloutLayer, frame);
    svg.append(this.viewport);
    this.svg = svg;
    this.host.replaceChildren(svg);
    this.attachEvents();
    this.applyTransform();
  }

  // Missed quiz answers are the one textured fill: ink dots on a darker beige.
  buildDefs(map) {
    const defs = svgElement('defs');
    const clip = svgElement('clipPath', { id: 'map-clip' });
    clip.append(svgElement('rect', { width: map.width, height: map.height }));
    const size = 6;
    const missedPattern = svgElement('pattern', { id: 'pat-missed', width: size, height: size, patternUnits: 'userSpaceOnUse' });
    missedPattern.append(
      svgElement('rect', { width: size, height: size, class: 'pattern-ground' }),
      svgElement('circle', { cx: size / 2, cy: size / 2, r: 1.1, class: 'pattern-dot' }),
    );
    defs.append(clip, missedPattern);
    this.patterns = [missedPattern];
    return defs;
  }

  attachEvents() {
    const svg = this.svg;
    svg.addEventListener('pointerdown', (event) => {
      svg.setPointerCapture(event.pointerId);
      this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      this.hideTooltip();
      if (this.pointers.size === 1) {
        this.gesture = { lastX: event.clientX, lastY: event.clientY, startX: event.clientX, startY: event.clientY, dragged: false, regionId: event.target.dataset?.id ?? null };
      } else if (this.gesture) {
        this.gesture.dragged = true;
        this.gesture.pinchDistance = this.pointerDistance();
      }
    });
    svg.addEventListener('pointermove', (event) => {
      if (!this.pointers.has(event.pointerId)) {
        this.updateHover(event);
        return;
      }
      this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (!this.gesture) return;
      if (this.pointers.size >= 2) {
        this.pinch();
        return;
      }
      const gesture = this.gesture;
      if (!gesture.dragged && Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) > DRAG_THRESHOLD_PX) {
        gesture.dragged = true;
        svg.classList.add('is-panning');
      }
      if (gesture.dragged) this.panBy(gesture.lastX, gesture.lastY, event.clientX, event.clientY);
      gesture.lastX = event.clientX;
      gesture.lastY = event.clientY;
    });
    const endPointer = (event) => {
      this.pointers.delete(event.pointerId);
      if (!this.gesture) return;
      if (this.pointers.size === 1) {
        const [remaining] = this.pointers.values();
        this.gesture.lastX = remaining.x;
        this.gesture.lastY = remaining.y;
        return;
      }
      if (this.pointers.size > 0) return;
      const { dragged, regionId } = this.gesture;
      this.gesture = null;
      svg.classList.remove('is-panning');
      if (event.type === 'pointerup' && !dragged && regionId) this.handlers.onRegionClick(regionId);
    };
    svg.addEventListener('pointerup', endPointer);
    svg.addEventListener('pointercancel', endPointer);
    svg.addEventListener('pointerleave', () => this.hideTooltip());
    svg.addEventListener('wheel', (event) => {
      event.preventDefault();
      this.zoomAt(this.toMapUnits(event.clientX, event.clientY), Math.exp(-event.deltaY * WHEEL_ZOOM_RATE));
    }, { passive: false });
  }

  updateHover(event) {
    const regionId = event.target.dataset?.id;
    if (this.hoveredId && this.hoveredId !== regionId) this.setState(this.hoveredId, 'is-hover', false);
    this.hoveredId = regionId ?? null;
    if (!regionId) {
      this.hideTooltip();
      return;
    }
    this.setState(regionId, 'is-hover', true);
    const text = this.handlers.describeHover(regionId);
    if (!text) {
      this.hideTooltip();
      return;
    }
    const frame = this.host.parentElement.getBoundingClientRect();
    this.tooltip.textContent = text;
    this.tooltip.hidden = false;
    this.tooltip.style.transform = `translate(${event.clientX - frame.left + 14}px, ${event.clientY - frame.top + 14}px)`;
  }

  hideTooltip() {
    this.tooltip.hidden = true;
  }

  pointerDistance() {
    const [first, second] = this.pointers.values();
    return Math.hypot(first.x - second.x, first.y - second.y);
  }

  pinch() {
    const [first, second] = this.pointers.values();
    const distance = this.pointerDistance();
    const previousDistance = this.gesture.pinchDistance || distance;
    this.gesture.pinchDistance = distance;
    this.zoomAt(this.toMapUnits((first.x + second.x) / 2, (first.y + second.y) / 2), distance / previousDistance);
  }

  // Converts a screen point into viewBox units (before the zoom transform).
  toMapUnits(clientX, clientY) {
    return new DOMPoint(clientX, clientY).matrixTransform(this.svg.getScreenCTM().inverse());
  }

  panBy(fromX, fromY, toX, toY) {
    const from = this.toMapUnits(fromX, fromY);
    const to = this.toMapUnits(toX, toY);
    this.view.x += to.x - from.x;
    this.view.y += to.y - from.y;
    this.applyTransform();
  }

  zoomAt(point, factor) {
    const { x, y, k } = this.view;
    const nextZoom = clamp(k * factor, MIN_ZOOM, MAX_ZOOM);
    this.view = { x: point.x - (point.x - x) * (nextZoom / k), y: point.y - (point.y - y) * (nextZoom / k), k: nextZoom };
    this.applyTransform();
  }

  zoomStep(direction) {
    this.zoomAt({ x: this.map.width / 2, y: this.map.height / 2 }, direction > 0 ? ZOOM_STEP : 1 / ZOOM_STEP);
  }

  fit() {
    this.view = { x: 0, y: 0, k: 1 };
    this.applyTransform();
  }

  // Keeps strokes, markers, text and pattern spacing the same size on screen at every zoom level.
  applyTransform() {
    if (!this.svg) return;
    const { width, height } = this.map;
    const view = this.view;
    view.x = clamp(view.x, width * (1 - view.k), 0);
    view.y = clamp(view.y, height * (1 - view.k), 0);
    this.viewport.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.k})`);
    const bounds = this.svg.getBoundingClientRect();
    const unitsPerPixel = bounds.width ? Math.max(width / bounds.width, height / bounds.height) : 1;
    const screenScale = unitsPerPixel / view.k;
    this.screenScale = screenScale;
    this.svg.style.setProperty('--label-size', `${LABEL_SIZE_PX * screenScale}px`);
    this.svg.style.setProperty('--callout-size', `${CALLOUT_SIZE_PX * screenScale}px`);
    this.svg.style.setProperty('--halo', `${HALO_PX * screenScale}px`);
    for (const marker of this.markers) marker.setAttribute('r', MARKER_RADIUS_PX * screenScale);
    for (const pattern of this.patterns) pattern.setAttribute('patternTransform', `scale(${screenScale})`);
    this.positionTexts();
  }

  setState(id, className, enabled) {
    for (const element of this.elementsById.get(id) ?? []) element.classList.toggle(className, enabled);
  }

  clearState(...classNames) {
    for (const elements of this.elementsById.values()) {
      for (const element of elements) element.classList.remove(...classNames);
    }
  }

  flash(id, className, milliseconds) {
    this.setState(id, className, true);
    setTimeout(() => this.setState(id, className, false), milliseconds);
  }

  setLevels(levelById) {
    for (const [id, elements] of this.elementsById) {
      for (const element of elements) {
        if (levelById) element.dataset.level = levelById.get(id);
        else delete element.dataset.level;
      }
    }
  }

  setLabelsVisible(visible) {
    this.svg.classList.toggle('show-labels', visible);
  }

  pinLabel(id) {
    this.labelsById.get(id).classList.add('is-pinned');
  }

  clearPinnedLabels() {
    for (const label of this.labelsById.values()) label.classList.remove('is-pinned');
  }

  // Paints the fill across a region from left to right, then leaves the region in that state.
  sweepIn(id, className) {
    if (REDUCED_MOTION.matches) {
      this.setState(id, className, true);
      return;
    }
    const [path] = this.elementsById.get(id);
    const box = path.getBBox();
    this.sweepCount += 1;
    const clipId = `sweep-${this.sweepCount}`;
    const clip = svgElement('clipPath', { id: clipId });
    const reveal = svgElement('rect', { x: box.x, y: box.y, width: 0, height: box.height });
    const grow = svgElement('animate', { attributeName: 'width', from: 0, to: box.width, dur: `${SWEEP_MS}ms`, fill: 'freeze', begin: 'indefinite' });
    reveal.append(grow);
    clip.append(reveal);
    const overlay = svgElement('path', { d: path.getAttribute('d'), class: `sweep ${className}`, 'clip-path': `url(#${clipId})` });
    this.sweepLayer.append(clip, overlay);
    grow.beginElement();
    const timer = setTimeout(() => {
      this.sweepTimers.delete(timer);
      clip.remove();
      overlay.remove();
      this.setState(id, className, true);
    }, SWEEP_MS);
    this.sweepTimers.add(timer);
  }

  clearSweeps() {
    for (const timer of this.sweepTimers) clearTimeout(timer);
    this.sweepTimers.clear();
    this.sweepLayer?.replaceChildren();
  }

  showCallout(id, text) {
    const region = this.map.regions.find((candidate) => candidate.id === id);
    const callout = svgElement('text', { class: 'callout', x: region.x, 'data-y': region.y, 'data-small': region.small ? 1 : 0 });
    callout.textContent = text;
    this.calloutLayer.append(callout);
    this.positionTexts();
    return callout;
  }

  removeCallout(callout) {
    callout.remove();
  }

  clearCallouts() {
    this.calloutLayer?.replaceChildren();
  }

  // Text for a small region sits above its marker so it never covers the circle.
  positionTexts() {
    const lift = MARKER_RADIUS_PX * MARKER_TEXT_LIFT * this.screenScale;
    for (const callout of this.calloutLayer.children) {
      callout.setAttribute('y', Number(callout.dataset.y) - (callout.dataset.small === '1' ? lift : 0));
    }
    for (const label of this.smallLabels) label.setAttribute('y', Number(label.dataset.y) - lift);
  }
}

const elements = {
  mapTabs: document.getElementById('map-tabs'),
  mapPicker: document.getElementById('map-picker'),
  modeTabs: document.getElementById('mode-tabs'),
  panel: document.getElementById('panel'),
};

for (const map of MAP_INDEX) elements.mapPicker.add(new Option(map.title, map.id));

// Mobile browsers can shrink only the visual viewport when the keyboard appears.
function fitToKeyboard() {
  const viewport = window.visualViewport;
  const keyboardOpen = viewport.scale === 1 && viewport.height < window.innerHeight * KEYBOARD_VIEWPORT_RATIO;
  document.body.classList.toggle('keyboard-open', keyboardOpen);
  document.body.style.setProperty('--visible-height', keyboardOpen ? `${viewport.height}px` : '');
}

window.visualViewport?.addEventListener('resize', fitToKeyboard);

const app = {
  map: null,
  requestedMapId: null,
  regionsById: new Map(),
  tourOrder: [],
  nearestById: new Map(),
  answerFormsById: new Map(),
  progress: null,
  mode: 'study',
  study: { selectedId: null, labelsVisible: false },
  factsHidden: localStorage.getItem(FACTS_HIDDEN_KEY) !== 'false',
  learn: null,
  quiz: null,
  pendingTimeout: null,
  timerInterval: null,
};

const mapView = new MapView(document.getElementById('map-host'), document.getElementById('tooltip'), {
  onRegionClick: handleRegionClick,
  describeHover: describeHover,
});

function regionName(id) {
  return app.regionsById.get(id).name;
}

function schedule(callback, milliseconds) {
  clearTimeout(app.pendingTimeout);
  app.pendingTimeout = setTimeout(callback, milliseconds);
}

function cancelScheduled() {
  clearTimeout(app.pendingTimeout);
  clearInterval(app.timerInterval);
}

function storageKey(mapId) {
  return `${STORAGE_PREFIX}${mapId}`;
}

function loadProgress(mapId) {
  const stored = localStorage.getItem(storageKey(mapId));
  return stored ? JSON.parse(stored) : { turn: 0, items: {}, best: {} };
}

function saveProgress() {
  localStorage.setItem(storageKey(app.map.id), JSON.stringify(app.progress));
}

function itemProgress(id) {
  return app.progress.items[id] ?? { box: 0, due: 0, seen: false };
}

function writableItem(id) {
  app.progress.items[id] ??= { box: 0, due: 0, seen: false };
  return app.progress.items[id];
}

function studyLevel(id) {
  const item = itemProgress(id);
  if (!item.seen) return 0;
  if (item.box >= MASTERED_BOX) return 3;
  if (item.box >= ALREADY_KNOWN_BOX) return 2;
  return 1;
}

function progressCounts() {
  let mastered = 0;
  let learning = 0;
  for (const region of app.map.regions) {
    const item = itemProgress(region.id);
    if (item.box >= MASTERED_BOX) mastered += 1;
    else if (item.seen) learning += 1;
  }
  return { mastered, learning, total: app.map.regions.length };
}

// Greedy nearest-neighbour walk so new places are introduced next to ones already learned.
function buildTourOrder(map) {
  const remaining = new Set(map.regions.map((region) => region.id));
  const order = [];
  let current = app.regionsById.get(map.startId);
  while (current) {
    order.push(current.id);
    remaining.delete(current.id);
    let nearest = null;
    let nearestDistance = Infinity;
    for (const id of remaining) {
      const candidate = app.regionsById.get(id);
      const distance = Math.hypot(candidate.x - current.x, candidate.y - current.y);
      if (distance < nearestDistance) {
        nearest = candidate;
        nearestDistance = distance;
      }
    }
    current = nearest;
  }
  return order;
}

// Bordering regions first, then the closest others: these make the hardest, most useful distractors.
function buildNearestList(region, map) {
  const distanceTo = (other) => Math.hypot(other.x - region.x, other.y - region.y);
  const borderIds = map.regions.filter((other) => region.borders.includes(other.name)).sort((a, b) => distanceTo(a) - distanceTo(b)).map((other) => other.id);
  const closeIds = map.regions.filter((other) => other.id !== region.id && !borderIds.includes(other.id)).sort((a, b) => distanceTo(a) - distanceTo(b)).map((other) => other.id);
  return [...borderIds, ...closeIds].slice(0, NEAREST_LIST_SIZE);
}

function normalizeAnswer(text) {
  return text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\bsaint\b/g, 'st').replace(/^the /, '')
    .replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff]/g, '');
}

function answerCandidates(text) {
  const normalized = normalizeAnswer(text);
  const candidates = [normalized];
  for (const suffix of ANSWER_SUFFIXES) {
    if (normalized.length > suffix.length + 2 && normalized.endsWith(suffix)) candidates.push(normalized.slice(0, -suffix.length));
  }
  return candidates;
}

function editDistance(first, second) {
  let previousRow = Array.from({ length: second.length + 1 }, (_, index) => index);
  for (let row = 1; row <= first.length; row++) {
    const currentRow = [row];
    for (let column = 1; column <= second.length; column++) {
      const substitutionCost = first[row - 1] === second[column - 1] ? 0 : 1;
      currentRow[column] = Math.min(previousRow[column] + 1, currentRow[column - 1] + 1, previousRow[column - 1] + substitutionCost);
    }
    previousRow = currentRow;
  }
  return previousRow[second.length];
}

function typoAllowance(length) {
  if (length >= 9) return 2;
  if (length >= 5) return 1;
  return 0;
}

// Exact matches on any region win first, so a real but wrong name is never accepted as a typo of the target.
function judgeTypedAnswer(text, targetId) {
  const candidates = answerCandidates(text);
  for (const [id, forms] of app.answerFormsById) {
    if (candidates.some((candidate) => forms.includes(candidate))) return { verdict: id === targetId ? 'exact' : 'wrong', matchedId: id };
  }
  const targetForms = app.answerFormsById.get(targetId);
  const isClose = candidates.some((candidate) => targetForms.some((form) => editDistance(candidate, form) <= typoAllowance(form.length)));
  return { verdict: isClose ? 'close' : 'wrong', matchedId: null };
}

const mapDataLoads = new Map();

// Each map's outlines live in their own script so only the chosen map is downloaded.
function loadMapData(entry) {
  const mapId = entry.id;
  if (!mapDataLoads.has(mapId)) {
    mapDataLoads.set(mapId, new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `data/map-${mapId}.js?v=${entry.version}`;
      script.onload = () => resolve(MAP_DATA[mapId]);
      script.onerror = () => {
        mapDataLoads.delete(mapId);
        script.remove();
        reject(new Error(`Could not download data/map-${mapId}.js`));
      };
      document.head.append(script);
    }));
  }
  return mapDataLoads.get(mapId);
}

async function selectMap(mapId) {
  cancelScheduled();
  const entry = MAP_INDEX.find((candidate) => candidate.id === mapId) ?? MAP_INDEX[0];
  app.requestedMapId = entry.id;
  renderTabs();
  if (!MAP_DATA[entry.id]) elements.panel.innerHTML = `<p class="note">Loading ${escapeHtml(entry.title)}…</p>`;
  let map;
  try {
    map = await loadMapData(entry);
  } catch (error) {
    if (app.requestedMapId === entry.id) {
      elements.panel.innerHTML = `<p class="feedback is-bad">${escapeHtml(error.message)}. Check your connection and pick the map again.</p>`;
    }
    return;
  }
  // A later tab click wins if the player switched maps while this one downloaded.
  if (app.requestedMapId !== entry.id) return;
  app.map = map;
  app.regionsById = new Map(map.regions.map((region) => [region.id, region]));
  app.tourOrder = buildTourOrder(map);
  app.nearestById = new Map(map.regions.map((region) => [region.id, buildNearestList(region, map)]));
  app.answerFormsById = new Map(map.regions.map((region) => [region.id, [...new Set([region.name, ...region.aliases].map(normalizeAnswer))]]));
  app.progress = loadProgress(map.id);
  app.study.selectedId = null;
  document.getElementById('map-frame').style.setProperty('--map-aspect', `${map.width} / ${map.height}`);
  mapView.load(map);
  selectMode(app.mode);
}

function selectMode(modeId) {
  cancelScheduled();
  app.mode = modeId;
  localStorage.setItem(LAST_SESSION_KEY, JSON.stringify({ mapId: app.map.id, mode: modeId }));
  mapView.clearState('is-target', 'is-correct', 'is-missed', 'is-wrong', 'is-reveal', 'is-selected');
  mapView.clearSweeps();
  mapView.clearPinnedLabels();
  mapView.clearCallouts();
  mapView.setLabelsVisible(modeId === 'study' && app.study.labelsVisible);
  mapView.setLevels(null);
  mapView.fit();
  renderTabs();
  if (modeId === 'study') enterStudy();
  if (modeId === 'learn') startLearnStep();
  if (modeId === 'quiz') enterQuizSetup();
}

function renderTabs() {
  elements.mapPicker.value = app.requestedMapId;
  elements.mapTabs.innerHTML = MAP_INDEX.map((map) => `<button type="button" data-map="${map.id}" aria-pressed="${map.id === app.requestedMapId}" title="${escapeHtml(map.title)}">${escapeHtml(map.shortTitle)}</button>`).join('');
  elements.modeTabs.innerHTML = MODES.map((mode) => `<button type="button" data-mode="${mode.id}" aria-pressed="${mode.id === app.mode}">${mode.title}</button>`).join('');
}

function updateMeter() {
  const { mastered, learning, total } = progressCounts();
  const masteredPercent = (mastered / total) * 100;
  const learningPercent = (learning / total) * 100;
  elements.panel.querySelector('.meter').innerHTML = `
    <div class="meter-text"><span><strong>${mastered}</strong> / ${total} ${app.map.nounPlural} mastered</span><span>${learning} learning</span></div>
    <div class="meter-bar"><span class="meter-mastered" style="width:${masteredPercent}%"></span><span class="meter-learning" style="width:${learningPercent}%"></span></div>`;
}

function renderPanel(body) {
  elements.panel.innerHTML = `<div class="meter"></div>${body}`;
  updateMeter();
  elements.panel.scrollTop = 0;
  elements.panel.querySelector('[autofocus]')?.focus({ preventScroll: true });
}

function regionTitle(region, { withSub = true } = {}) {
  const sub = withSub && region.sub ? ` <span class="sub">${escapeHtml(region.sub)}</span>` : '';
  return `${escapeHtml(region.name)}${sub}`;
}

function bordersLine(region) {
  if (!region.borders.length) return `<p class="note">Borders no other ${app.map.noun} on land.</p>`;
  return `<p class="note">Borders ${region.borders.map(escapeHtml).join(', ')}.</p>`;
}

// Study mode

function enterStudy() {
  mapView.setLevels(new Map(app.map.regions.map((region) => [region.id, studyLevel(region.id)])));
  if (app.study.selectedId) selectStudyRegion(app.study.selectedId);
  else renderStudy();
}

function selectStudyRegion(id) {
  mapView.clearState('is-selected');
  mapView.clearCallouts();
  app.study.selectedId = id;
  mapView.setState(id, 'is-selected', true);
  mapView.showCallout(id, regionName(id));
  renderStudy();
}

function renderStudy() {
  const selected = app.study.selectedId && app.regionsById.get(app.study.selectedId);
  const detail = selected
    ? `<h2 class="prompt">${regionTitle(selected)}</h2>
       ${bordersLine(selected)}
       <p class="note">Status: ${STUDY_LEVELS[studyLevel(selected.id)].title}.</p>
       ${selected.borders.length ? `<div class="chips">${selected.borders.map((name) => {
    const neighbor = app.map.regions.find((region) => region.name === name);
    return `<button type="button" class="chip" data-action="study-select" data-id="${neighbor.id}">${escapeHtml(name)}</button>`;
  }).join('')}</div>` : ''}`
    : `<h2 class="prompt">Explore the map</h2><p class="note">Hover or tap a ${app.map.noun} to see its name. Drag to pan, scroll or pinch to zoom.</p>`;
  const list = app.map.regions.map((region) => {
    const level = STUDY_LEVELS[studyLevel(region.id)];
    const pressed = region.id === app.study.selectedId;
    return `<button type="button" class="list-item" data-action="study-select" data-id="${region.id}" aria-pressed="${pressed}" title="${level.title}"><span class="level-mark">${level.mark}</span>${escapeHtml(region.name)}</button>`;
  }).join('');
  renderPanel(`
    <section class="card">
      <p class="eyebrow">Study · ${app.map.title}</p>
      ${detail}
      <div class="actions">
        <button type="button" data-action="toggle-labels" aria-pressed="${app.study.labelsVisible}">${app.study.labelsVisible ? 'Hide' : 'Show'} all names</button>
        <button type="button" class="primary" data-action="goto-learn">Start learning</button>
      </div>
    </section>
    <section class="card">
      <div class="legend">
        <span><i class="swatch swatch-level-0"></i>not started</span>
        <span><i class="swatch swatch-level-1"></i>learning</span>
        <span><i class="swatch swatch-level-2"></i>almost</span>
        <span><i class="swatch swatch-level-3"></i>mastered</span>
      </div>
      <div class="list">${list}</div>
      <button type="button" class="link" data-action="reset-progress">Reset ${app.map.title} progress</button>
    </section>`);
}

// Learn mode

function questionKindForBox(box) {
  if (box === 0) return 'choose';
  if (box < ALREADY_KNOWN_BOX) return 'find';
  if (box === ALREADY_KNOWN_BOX) return 'type';
  return Math.random() < 0.5 ? 'find' : 'type';
}

function pickNextLearnStep(lastId) {
  const { turn } = app.progress;
  const byDueThenBox = (first, second) => itemProgress(first).due - itemProgress(second).due || itemProgress(first).box - itemProgress(second).box;
  const seenIds = app.tourOrder.filter((id) => itemProgress(id).seen);
  const candidateIds = seenIds.filter((id) => id !== lastId);
  const dueIds = candidateIds.filter((id) => itemProgress(id).due <= turn).sort(byDueThenBox);
  if (dueIds.length) return { step: 'review', id: dueIds[0] };
  const nextNewId = app.tourOrder.find((id) => !itemProgress(id).seen);
  const shakyCount = seenIds.filter((id) => itemProgress(id).box < SHAKY_BOX).length;
  if (nextNewId && shakyCount < MAX_SHAKY_ITEMS) return { step: 'intro', id: nextNewId };
  const learningIds = candidateIds.filter((id) => itemProgress(id).box < MASTERED_BOX).sort(byDueThenBox);
  if (learningIds.length) return { step: 'review', id: learningIds[0] };
  if (nextNewId) return { step: 'intro', id: nextNewId };
  return { step: 'review', id: candidateIds.sort(byDueThenBox)[0] ?? seenIds[0], allMastered: true };
}

function resetLearnMap() {
  mapView.clearState('is-target', 'is-correct', 'is-wrong', 'is-reveal');
  mapView.clearSweeps();
  mapView.clearCallouts();
}

function showLearnCorrect(id) {
  mapView.setState(id, 'is-target', false);
  mapView.sweepIn(id, 'is-correct');
  mapView.showCallout(id, regionName(id));
}

function startLearnStep() {
  resetLearnMap();
  const lastId = app.learn?.id ?? null;
  const next = pickNextLearnStep(lastId);
  if (next.step === 'intro') {
    app.learn = { phase: 'intro', id: next.id };
    mapView.setState(next.id, 'is-target', true);
    mapView.showCallout(next.id, regionName(next.id));
    renderLearn();
    return;
  }
  const kind = questionKindForBox(itemProgress(next.id).box);
  app.learn = { phase: 'ask', id: next.id, kind, allMastered: Boolean(next.allMastered), choices: kind === 'choose' ? buildChoices(next.id) : null };
  if (kind !== 'find') mapView.setState(next.id, 'is-target', true);
  renderLearn();
}

function buildChoices(id) {
  const distractors = shuffle(app.nearestById.get(id).slice(0, DISTRACTOR_POOL_SIZE)).slice(0, CHOICE_COUNT - 1);
  return shuffle([id, ...distractors]);
}

function recordIntro(id, alreadyKnown) {
  const item = writableItem(id);
  item.seen = true;
  item.box = alreadyKnown ? ALREADY_KNOWN_BOX : 0;
  item.due = app.progress.turn + (alreadyKnown ? 1 : REVIEW_INTERVALS[0]);
  app.progress.turn += 1;
  saveProgress();
}

function recordLearnAnswer(id, correct) {
  const item = writableItem(id);
  item.seen = true;
  item.box = correct ? Math.min(item.box + 1, MAX_BOX) : 0;
  item.due = app.progress.turn + REVIEW_INTERVALS[item.box];
  app.progress.turn += 1;
  saveProgress();
}

function renderLearn() {
  const learn = app.learn;
  const region = app.regionsById.get(learn.id);
  const noun = app.map.noun;
  let body = '';
  if (learn.phase === 'intro') {
    body = `
      <p class="eyebrow">New ${noun}</p>
      <h2 class="prompt">${regionTitle(region)}</h2>
      ${bordersLine(region)}
      <p class="note">Note where it sits. You will be asked about it in a moment.</p>
      <div class="actions">
        <button type="button" class="primary" data-action="intro-next" data-primary autofocus>Got it</button>
        <button type="button" data-action="intro-known">I already know it</button>
      </div>`;
  } else if (learn.kind === 'choose') {
    const answered = learn.phase === 'feedback';
    body = `
      <p class="eyebrow">Which ${noun} is black?</p>
      <div class="choices">${learn.choices.map((id, index) => {
    const stateClass = answered && id === learn.id ? 'is-answer' : answered && id === learn.pickedId ? 'is-picked' : '';
    return `<button type="button" class="choice ${stateClass}" data-action="choose" data-id="${id}" ${answered ? 'disabled' : ''}><kbd>${index + 1}</kbd>${regionTitle(app.regionsById.get(id))}</button>`;
  }).join('')}</div>
      ${answered ? '' : `<div class="actions"><button type="button" class="link" data-action="dont-know">I don't know</button></div>`}`;
  } else if (learn.kind === 'find') {
    body = `
      <p class="eyebrow">Find this ${noun}</p>
      <h2 class="prompt">${regionTitle(region)}</h2>
      ${learn.phase === 'ask' ? `<p class="note">Click it on the map.</p><div class="actions"><button type="button" class="link" data-action="show-me">Show me</button></div>` : ''}`;
  } else {
    const answered = learn.phase === 'feedback';
    body = `
      <p class="eyebrow">Name the black ${noun}</p>
      <form class="answer-form" data-form="learn-type">
        <input name="answer" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Type a name" ${answered ? 'disabled' : 'autofocus'} value="${escapeHtml(learn.typed ?? '')}">
        <button type="submit" class="primary" ${answered ? 'disabled' : ''}>Check</button>
      </form>
      ${answered ? '' : `<div class="actions"><button type="button" class="link" data-action="dont-know">I don't know</button></div>`}`;
  }
  const feedback = learn.feedback ? `<p class="feedback ${learn.feedbackTone}">${learn.feedback}</p>` : '';
  const continueButton = learn.phase === 'feedback' && learn.needsContinue
    ? `<div class="actions"><button type="button" class="primary" data-action="continue" data-primary autofocus>Continue</button></div>` : '';
  const banner = learn.allMastered ? `<p class="note">Every ${noun} is mastered. These are review questions.</p>` : '';
  renderPanel(`<section class="card">${banner}${body}${feedback}${continueButton}</section>
    <section class="card quiet"><p class="note">Learn introduces a few ${app.map.nounPlural} at a time and brings back the ones you miss sooner. Progress saves in this browser.</p></section>`);
}

function finishLearnQuestion(correct, feedbackHtml, { needsContinue, delay = CORRECT_ADVANCE_MS } = {}) {
  const learn = app.learn;
  recordLearnAnswer(learn.id, correct);
  learn.phase = 'feedback';
  learn.feedback = feedbackHtml;
  learn.feedbackTone = correct ? 'is-good' : 'is-bad';
  learn.needsContinue = needsContinue;
  renderLearn();
  if (!needsContinue) schedule(startLearnStep, delay);
}

function revealLearnAnswer() {
  const learn = app.learn;
  mapView.setState(learn.id, 'is-target', true);
  mapView.clearCallouts();
  mapView.showCallout(learn.id, regionName(learn.id));
}

function answerLearnChoice(pickedId) {
  const learn = app.learn;
  if (learn.phase !== 'ask') return;
  learn.pickedId = pickedId;
  if (pickedId === learn.id) {
    showLearnCorrect(learn.id);
    finishLearnQuestion(true, 'Correct.');
    return;
  }
  revealLearnAnswer();
  finishLearnQuestion(false, `No. This is ${escapeHtml(regionName(learn.id))}.`, { needsContinue: true });
}

function answerLearnTyped(text) {
  const learn = app.learn;
  if (learn.phase !== 'ask' || !text.trim()) return;
  learn.typed = text;
  const { verdict, matchedId } = judgeTypedAnswer(text, learn.id);
  const name = escapeHtml(regionName(learn.id));
  if (verdict === 'exact') {
    showLearnCorrect(learn.id);
    finishLearnQuestion(true, 'Correct.');
    return;
  }
  if (verdict === 'close') {
    showLearnCorrect(learn.id);
    finishLearnQuestion(true, `Correct. It is spelled ${name}.`, { delay: FEEDBACK_ADVANCE_MS });
    return;
  }
  mapView.showCallout(learn.id, regionName(learn.id));
  const mixup = matchedId ? ` ${escapeHtml(regionName(matchedId))} is also labeled on the map.` : '';
  if (matchedId) {
    mapView.flash(matchedId, 'is-wrong', WRONG_FLASH_MS);
    mapView.showCallout(matchedId, regionName(matchedId));
  }
  finishLearnQuestion(false, `No. This is ${name}.${mixup}`, { needsContinue: true });
}

function answerLearnFind(clickedId) {
  const learn = app.learn;
  if (learn.phase === 'reveal') {
    if (clickedId === learn.id) startLearnStep();
    return;
  }
  if (learn.phase !== 'ask') return;
  if (clickedId === learn.id) {
    showLearnCorrect(clickedId);
    finishLearnQuestion(true, 'Correct.');
    return;
  }
  mapView.flash(clickedId, 'is-wrong', WRONG_FLASH_MS);
  mapView.showCallout(clickedId, regionName(clickedId));
  enterFindReveal(`That is ${escapeHtml(regionName(clickedId))}.`);
}

function enterFindReveal(prefix) {
  const learn = app.learn;
  recordLearnAnswer(learn.id, false);
  learn.phase = 'reveal';
  learn.feedback = `${prefix} ${escapeHtml(regionName(learn.id))} is flashing. Click it to continue.`;
  learn.feedbackTone = 'is-bad';
  mapView.setState(learn.id, 'is-reveal', true);
  mapView.showCallout(learn.id, regionName(learn.id));
  renderLearn();
}

// Quiz mode

function enterQuizSetup() {
  app.quiz = { phase: 'setup', kind: app.quiz?.kind ?? 'find' };
  renderQuiz();
}

function startQuiz() {
  cancelScheduled();
  mapView.clearState('is-target', 'is-correct', 'is-missed', 'is-wrong', 'is-reveal');
  mapView.clearSweeps();
  mapView.clearPinnedLabels();
  mapView.clearCallouts();
  const quiz = app.quiz;
  Object.assign(quiz, {
    phase: 'ask', queue: shuffle(app.map.regions.map((region) => region.id)), index: 0, wrongClicks: 0,
    correctIds: [], missedIds: [], doneIds: new Set(), activeMs: 0, askStartedAt: 0,
    feedback: '', feedbackTone: 'is-bad',
  });
  app.timerInterval = setInterval(updateQuizClock, TIMER_TICK_MS);
  renderQuizCard();
  presentQuizQuestion();
}

function quizTargetId() {
  return app.quiz.queue[app.quiz.index];
}

function presentQuizQuestion() {
  const quiz = app.quiz;
  quiz.phase = 'ask';
  quiz.wrongClicks = 0;
  quiz.askStartedAt = Date.now();
  mapView.clearState('is-target', 'is-reveal');
  if (quiz.kind === 'type') {
    mapView.setState(quizTargetId(), 'is-target', true);
    const input = elements.panel.querySelector('input[name="answer"]');
    input.value = '';
    input.focus({ preventScroll: true });
  } else {
    elements.panel.querySelector('.prompt').innerHTML = regionTitle(app.regionsById.get(quizTargetId()));
  }
  elements.panel.scrollTop = 0;
  updateQuizQuestion();
}

// The feedback delay never counts toward the player's time.
function quizElapsedMs() {
  const quiz = app.quiz;
  return quiz.activeMs + (quiz.phase === 'ask' ? Date.now() - quiz.askStartedAt : 0);
}

function updateQuizClock() {
  const clock = elements.panel.querySelector('[data-clock]');
  if (clock && app.quiz?.queue) clock.textContent = formatDuration(quizElapsedMs());
}

function completeQuizQuestion(feedbackHtml, feedbackTone, { plainCorrect = false } = {}) {
  const quiz = app.quiz;
  quiz.activeMs = quizElapsedMs();
  quiz.phase = 'answered';
  updateMeter();
  if (app.factsHidden && plainCorrect) {
    advanceQuiz();
    return;
  }
  quiz.feedback = feedbackHtml;
  quiz.feedbackTone = feedbackTone;
  updateQuizQuestion();
  schedule(advanceQuiz, FEEDBACK_ADVANCE_MS);
}

// A quiz answer also moves the learning boxes, so a strong quiz run skips drills you do not need.
function recordQuizAnswer(id, correct) {
  const quiz = app.quiz;
  const item = writableItem(id);
  item.seen = true;
  item.box = correct ? Math.min(Math.max(item.box + 1, quiz.kind === 'type' ? ALREADY_KNOWN_BOX : SHAKY_BOX), MAX_BOX) : 0;
  item.due = app.progress.turn + REVIEW_INTERVALS[item.box];
  saveProgress();
  quiz.doneIds.add(id);
  (correct ? quiz.correctIds : quiz.missedIds).push(id);
  if (correct) {
    mapView.setState(id, 'is-target', false);
    mapView.sweepIn(id, 'is-correct');
    mapView.pinLabel(id);
  } else {
    mapView.setState(id, 'is-missed', true);
  }
}

function advanceQuiz() {
  const quiz = app.quiz;
  mapView.clearCallouts();
  quiz.index += 1;
  quiz.feedback = '';
  quiz.feedbackTone = 'is-bad';
  if (quiz.index >= quiz.queue.length) finishQuiz();
  else presentQuizQuestion();
}

function answerQuizFind(clickedId) {
  const quiz = app.quiz;
  const targetId = quizTargetId();
  if (quiz.phase !== 'ask') return;
  if (quiz.doneIds.has(clickedId)) {
    mapView.flash(clickedId, 'is-wrong', WRONG_FLASH_MS);
    return;
  }
  if (clickedId === targetId) {
    const firstTry = quiz.wrongClicks === 0;
    recordQuizAnswer(targetId, firstTry);
    const tries = quiz.wrongClicks + 1;
    completeQuizQuestion(firstTry ? 'Correct.' : `Found on try ${tries}, so it counts as a miss.`, firstTry ? 'is-good' : 'is-bad', { plainCorrect: firstTry });
    return;
  }
  quiz.wrongClicks += 1;
  mapView.flash(clickedId, 'is-wrong', WRONG_FLASH_MS);
  const callout = mapView.showCallout(clickedId, regionName(clickedId));
  setTimeout(() => mapView.removeCallout(callout), WRONG_FLASH_MS);
  if (quiz.wrongClicks < QUIZ_MAX_WRONG_CLICKS) {
    quiz.feedback = `That is ${escapeHtml(regionName(clickedId))}. ${QUIZ_MAX_WRONG_CLICKS - quiz.wrongClicks} ${QUIZ_MAX_WRONG_CLICKS - quiz.wrongClicks === 1 ? 'try' : 'tries'} left.`;
    updateQuizQuestion();
    return;
  }
  revealQuizFind();
}

function revealQuizFind() {
  const targetId = quizTargetId();
  recordQuizAnswer(targetId, false);
  mapView.setState(targetId, 'is-reveal', true);
  mapView.showCallout(targetId, regionName(targetId));
  completeQuizQuestion(`${escapeHtml(regionName(targetId))} is flashing.`, 'is-bad');
}

function answerQuizTyped(text) {
  const quiz = app.quiz;
  if (quiz.phase !== 'ask' || !text.trim()) return;
  const targetId = quizTargetId();
  const { verdict } = judgeTypedAnswer(text, targetId);
  if (verdict === 'exact') {
    recordQuizAnswer(targetId, true);
    completeQuizQuestion('Correct.', 'is-good', { plainCorrect: true });
    return;
  }
  if (verdict === 'close') {
    recordQuizAnswer(targetId, true);
    completeQuizQuestion(`Accepted. It is spelled ${escapeHtml(regionName(targetId))}.`, 'is-good');
    return;
  }
  skipQuizTyped();
}

function skipQuizTyped() {
  const targetId = quizTargetId();
  recordQuizAnswer(targetId, false);
  mapView.showCallout(targetId, regionName(targetId));
  completeQuizQuestion(`It is ${escapeHtml(regionName(targetId))}.`, 'is-bad');
}

function finishQuiz() {
  const quiz = app.quiz;
  cancelScheduled();
  quiz.elapsedMs = quizElapsedMs();
  quiz.phase = 'results';
  mapView.clearState('is-target', 'is-reveal');
  const answeredCount = quiz.correctIds.length + quiz.missedIds.length;
  const total = app.map.regions.length;
  const finishedAll = answeredCount === total;
  const best = app.progress.best[quiz.kind];
  const isBetter = !best || quiz.correctIds.length > best.score || (quiz.correctIds.length === best.score && quiz.elapsedMs < best.ms);
  quiz.newBest = finishedAll && isBetter;
  if (quiz.newBest) {
    app.progress.best[quiz.kind] = { score: quiz.correctIds.length, total, ms: quiz.elapsedMs };
    saveProgress();
  }
  renderQuiz();
}

function practiceMissed() {
  for (const id of app.quiz.missedIds) writableItem(id).due = app.progress.turn;
  saveProgress();
  selectMode('learn');
}

function bestLine(kind) {
  const best = app.progress.best[kind];
  return best ? `${best.score} / ${best.total} in ${formatDuration(best.ms)}` : 'no run yet';
}

function renderQuiz() {
  const quiz = app.quiz;
  const total = app.map.regions.length;
  const noun = app.map.noun;
  if (quiz.phase === 'setup') {
    renderPanel(`<section class="card">
      <p class="eyebrow">Quiz · all ${total} ${app.map.nounPlural}</p>
      <h2 class="prompt">How do you want to answer?</h2>
      <div class="choices">${QUIZ_KINDS.map((kind) => `
        <button type="button" class="choice" data-action="quiz-kind" data-kind="${kind.id}" aria-pressed="${kind.id === quiz.kind}">
          ${kind.title}<span class="sub">Best: ${bestLine(kind.id)}</span>
        </button>`).join('')}</div>
      <label class="hint-option"><input type="checkbox" data-action="toggle-facts" ${app.factsHidden ? '' : 'checked'}> Show fun facts as hints</label>
      <div class="actions"><button type="button" class="primary" data-action="quiz-start" data-primary autofocus>Start quiz</button></div>
      <p class="note">First-try answers count. Find gives ${QUIZ_MAX_WRONG_CLICKS} clicks per ${noun}. The quiz advances automatically.</p>
    </section>`);
    return;
  }
  if (quiz.phase === 'results') {
    const score = quiz.correctIds.length;
    const answered = score + quiz.missedIds.length;
    const percent = answered ? Math.round((score / answered) * 100) : 0;
    const missed = quiz.missedIds.map((id) => `<span class="chip">${escapeHtml(regionName(id))}</span>`).join('');
    renderPanel(`<section class="card">
      <p class="eyebrow">Quiz results · ${QUIZ_KINDS.find((kind) => kind.id === quiz.kind).title}</p>
      <h2 class="prompt score">${score} / ${answered}<span class="sub">${percent}% in ${formatDuration(quiz.elapsedMs)}</span></h2>
      ${answered < total ? `<p class="note">Ended early after ${answered} of ${total}.</p>` : ''}
      <p class="note">${quiz.newBest ? 'New best.' : `Best: ${bestLine(quiz.kind)}.`}</p>
      ${missed ? `<p class="note">Missed:</p><div class="chips">${missed}</div>` : `<p class="note">No misses.</p>`}
      <div class="actions">
        ${missed ? `<button type="button" class="primary" data-action="quiz-practice" data-primary autofocus>Practice the misses</button>` : ''}
        <button type="button" ${missed ? '' : 'class="primary" data-primary autofocus'} data-action="quiz-start">Run it again</button>
        <button type="button" data-action="quiz-setup">Change quiz</button>
      </div>
    </section>`);
    return;
  }
}

// Keep the same input mounted and focused so mobile keyboards stay open between guesses.
function renderQuizCard() {
  const question = app.quiz.kind === 'find'
    ? `<p class="eyebrow">Find</p><h2 class="prompt"></h2>`
    : `<p class="eyebrow">Name the black ${app.map.noun}</p>
      <form class="answer-form" data-form="quiz-type">
        <input name="answer" aria-label="Place name" autocomplete="off" autocapitalize="words" autocorrect="off" enterkeyhint="go" spellcheck="false" placeholder="Type a name">
        <button type="submit" class="primary">Check</button>
      </form>`;
  renderPanel(`<section class="card">
    <div class="quiz-status"></div>
    ${question}
    <p class="feedback" hidden></p>
    <div class="quiz-actions">
      <button type="button" class="link" data-action="quiz-skip">Skip</button>
      <button type="button" class="link" data-action="toggle-facts"></button>
      <button type="button" class="link" data-action="quiz-end">End quiz</button>
    </div>
    <section class="facts" data-facts hidden></section>
    </section>
    <section class="card quiet"><div class="legend"><span><i class="swatch swatch-correct"></i>correct</span><span><i class="swatch swatch-missed"></i>missed</span></div></section>`);
}

function updateQuizQuestion() {
  const quiz = app.quiz;
  const answered = quiz.phase === 'answered';
  const panel = elements.panel;
  panel.querySelector('.quiz-status').innerHTML = `<span>${quiz.index + 1} / ${quiz.queue.length}</span><span>${quiz.correctIds.length} correct</span><span data-clock>${formatDuration(quizElapsedMs())}</span>`;
  const feedback = panel.querySelector('.feedback');
  feedback.hidden = !quiz.feedback;
  feedback.className = `feedback ${quiz.feedbackTone}`;
  feedback.innerHTML = quiz.feedback;
  panel.querySelector('[data-action="quiz-skip"]').disabled = answered;
  if (quiz.kind === 'type') panel.querySelector('[type="submit"]').disabled = answered;
  updateHints();
}

function updateHints() {
  const answered = app.quiz.phase === 'answered';
  elements.panel.querySelector('[data-action="toggle-facts"]').textContent = app.factsHidden ? 'Show hints' : 'Hide hints';
  const facts = elements.panel.querySelector('[data-facts]');
  facts.hidden = app.factsHidden;
  facts.classList.remove('is-revealed');
  if (app.factsHidden) {
    facts.replaceChildren();
    return;
  }
  facts.innerHTML = renderFacts(app.regionsById.get(quizTargetId()));
  // Rendered blurred first, then unblurred on the next frame so the reveal animates.
  if (answered) requestAnimationFrame(() => requestAnimationFrame(() => revealFacts(facts)));
}

const HIDDEN_WORDS = /\[\[([^\[\]]+)\]\]/g;

function renderFacts(region) {
  const items = region.facts.map((fact) => {
    return `<li>${escapeHtml(fact).replace(HIDDEN_WORDS, '<span class="hidden-word" aria-hidden="true">$1</span>')}</li>`;
  }).join('');
  return `<p class="eyebrow">Fun facts</p><ol>${items}</ol>`;
}

function revealFacts(facts) {
  if (app.quiz.phase !== 'answered') return;
  facts.classList.add('is-revealed');
  for (const word of facts.querySelectorAll('.hidden-word')) word.removeAttribute('aria-hidden');
}

// Routing

function handleRegionClick(id) {
  if (app.mode === 'study') selectStudyRegion(id);
  else if (app.mode === 'learn' && app.learn?.kind === 'find') answerLearnFind(id);
  else if (app.mode === 'quiz' && app.quiz?.kind === 'find' && app.quiz.queue) answerQuizFind(id);
}

function describeHover(id) {
  const region = app.regionsById.get(id);
  const label = region.sub ? `${region.name} ${region.sub}` : region.name;
  if (app.mode === 'study') return label;
  if (app.mode === 'learn' && app.learn?.phase !== 'ask') return label;
  if (app.mode === 'quiz' && (app.quiz?.doneIds?.has(id) || app.quiz?.phase === 'results')) return label;
  return null;
}

const panelActions = {
  'study-select': (button) => selectStudyRegion(button.dataset.id),
  'toggle-labels': () => {
    app.study.labelsVisible = !app.study.labelsVisible;
    mapView.setLabelsVisible(app.study.labelsVisible);
    renderStudy();
  },
  'goto-learn': () => selectMode('learn'),
  'reset-progress': () => {
    if (!confirm(`Erase all ${app.map.title} progress and quiz bests?`)) return;
    app.progress = { turn: 0, items: {}, best: {} };
    saveProgress();
    enterStudy();
  },
  'intro-next': () => {
    recordIntro(app.learn.id, false);
    startLearnStep();
  },
  'intro-known': () => {
    recordIntro(app.learn.id, true);
    startLearnStep();
  },
  choose: (button) => answerLearnChoice(button.dataset.id),
  'dont-know': () => {
    if (app.learn.phase !== 'ask') return;
    revealLearnAnswer();
    finishLearnQuestion(false, `This is ${escapeHtml(regionName(app.learn.id))}.`, { needsContinue: true });
  },
  'show-me': () => {
    if (app.learn.phase === 'ask') enterFindReveal('');
  },
  continue: () => startLearnStep(),
  'quiz-kind': (button) => {
    app.quiz.kind = button.dataset.kind;
    for (const choice of elements.panel.querySelectorAll('[data-action="quiz-kind"]')) {
      choice.setAttribute('aria-pressed', String(choice === button));
    }
  },
  'quiz-start': () => startQuiz(),
  'quiz-setup': () => enterQuizSetup(),
  'quiz-skip': () => {
    if (app.quiz.kind === 'find') revealQuizFind();
    else skipQuizTyped();
  },
  'toggle-facts': () => {
    app.factsHidden = !app.factsHidden;
    localStorage.setItem(FACTS_HIDDEN_KEY, String(app.factsHidden));
    if (app.quiz.phase !== 'setup') updateHints();
  },
  'quiz-end': () => finishQuiz(),
  'quiz-practice': () => practiceMissed(),
};

elements.panel.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (button && !button.disabled) panelActions[button.dataset.action](button);
});

// Tapping Check should not dismiss the keyboard before the form submits.
elements.panel.addEventListener('mousedown', (event) => {
  if (event.target.matches('[data-form="quiz-type"] button') && document.activeElement === event.target.form.elements.answer) {
    event.preventDefault();
  }
});

elements.panel.addEventListener('beforeinput', (event) => {
  if (event.target.form?.dataset.form === 'quiz-type' && app.quiz.phase === 'answered') event.preventDefault();
});

elements.panel.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = event.target.elements.answer.value;
  if (event.target.dataset.form === 'learn-type') answerLearnTyped(text);
  else answerQuizTyped(text);
});

elements.mapPicker.addEventListener('change', () => selectMap(elements.mapPicker.value));

elements.mapTabs.addEventListener('click', (event) => {
  const button = event.target.closest('[data-map]');
  if (button && button.dataset.map !== app.requestedMapId) selectMap(button.dataset.map);
});

elements.modeTabs.addEventListener('click', (event) => {
  const button = event.target.closest('[data-mode]');
  if (button && app.map) selectMode(button.dataset.mode);
});

document.querySelector('.zoom-controls').addEventListener('click', (event) => {
  const zoom = event.target.closest('[data-zoom]')?.dataset.zoom;
  if (zoom === 'in') mapView.zoomStep(1);
  if (zoom === 'out') mapView.zoomStep(-1);
  if (zoom === 'fit') mapView.fit();
});

document.addEventListener('keydown', (event) => {
  const typing = event.target instanceof HTMLInputElement;
  if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) {
    elements.panel.querySelector('[data-primary]:not([disabled])')?.click();
    return;
  }
  const choiceIndex = Number(event.key) - 1;
  if (app.mode === 'learn' && app.learn?.kind === 'choose' && choiceIndex >= 0 && choiceIndex < CHOICE_COUNT) {
    elements.panel.querySelectorAll('[data-action="choose"]')[choiceIndex]?.click();
  }
});

const lastSession = JSON.parse(localStorage.getItem(LAST_SESSION_KEY) ?? 'null');
app.mode = MODES.some((mode) => mode.id === lastSession?.mode) ? lastSession.mode : 'study';
selectMap(lastSession?.mapId ?? MAP_INDEX[0].id);
