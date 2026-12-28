'use strict';

const FLAGS = {
  USA: '<svg width="18" height="12" viewBox="0 0 18 12"><rect width="18" height="12" fill="#b22234"/><path d="M0 2h18M0 4h18M0 6h18M0 8h18M0 10h18" stroke="#fff" stroke-width="1"/><rect width="8" height="6" fill="#3c3b6e"/></svg>',
  Denmark: '<svg width="18" height="12" viewBox="0 0 18 12"><rect width="18" height="12" fill="#c8102e"/><path d="M6 0v12M0 6h18" stroke="#fff" stroke-width="2"/></svg>',
  Russia: '<svg width="18" height="12" viewBox="0 0 18 12"><rect width="18" height="4" fill="#fff"/><rect y="4" width="18" height="4" fill="#0039a6"/><rect y="8" width="18" height="4" fill="#d52b1e"/></svg>',
  China: '<svg width="18" height="12" viewBox="0 0 18 12"><rect width="18" height="12" fill="#de2910"/><polygon points="3,1.5 3.6,3.3 5.4,3.3 3.9,4.4 4.5,6.2 3,5.1 1.5,6.2 2.1,4.4 0.6,3.3 2.4,3.3" fill="#ffde00"/></svg>',
  EU: '<svg width="18" height="12" viewBox="0 0 18 12"><rect width="18" height="12" fill="#003399"/><circle cx="9" cy="6" r="3.2" fill="none" stroke="#ffcc00" stroke-width="1.2" stroke-dasharray="1 1.1"/></svg>'
};

const PALETTE = ['#38bdf8', '#facc15', '#f43f5e', '#a855f7', '#10b981', '#fb923c'];

const SAMPLE = {
  id: 'global_scanner',
  title: 'GEORBIT // ORBITAL INFLUENCE SCANNER',
  description: 'Click ANY country to highlight in GOLD and scan regional & global pressures.',
  categories: [
    { id: 'USA', name: 'USA', color: '#38bdf8' },
    { id: 'Denmark', name: 'Denmark', color: '#f43f5e' },
    { id: 'EU', name: 'EU', color: '#3b82f6' },
    { id: 'Russia', name: 'Russia', color: '#f97316' },
    { id: 'China', name: 'China', color: '#dc2626' }
  ],
  filters: [
    { id: 'total', name: 'Total Influence' },
    { id: 'infrastructure', name: 'Military & Bases' },
    { id: 'economy', name: 'Economy & Trade' },
    { id: 'diplomacy', name: 'Diplomacy' }
  ],
  regions: [
    {
      id: 'greenland',
      name: 'Greenland',
      country: 'Greenland',
      lat: 72,
      lng: -42,
      metrics: { Status: 'Contested Arctic Territory', 'Primary Focus': 'Minerals & Radar' },
      scores: {
        total: { USA: 42, Denmark: 33, EU: 8, Russia: 7, China: 10 },
        infrastructure: { USA: 55, Denmark: 28, EU: 5, Russia: 7, China: 5 },
        economy: { USA: 25, Denmark: 45, EU: 10, Russia: 5, China: 15 },
        diplomacy: { USA: 44, Denmark: 36, EU: 8, Russia: 5, China: 7 }
      },
      arcs: [
        { origin: { lat: 38.90, lng: -77.03, name: 'USA' }, destLat: 64.18, destLng: -51.69, category: 'USA', value: 7.2 },
        { origin: { lat: 55.68, lng: 12.57, name: 'Denmark' }, destLat: 65.61, destLng: -37.63, category: 'Denmark', value: 6.8 },
        { origin: { lat: 55.75, lng: 37.61, name: 'Russia' }, destLat: 81.60, destLng: -16.66, category: 'Russia', value: 5.4 },
        { origin: { lat: 39.90, lng: 116.40, name: 'China' }, destLat: 69.22, destLng: -51.10, category: 'China', value: 5.9 }
      ]
    }
  ],
  ticker: [
    'GLOBAL ORBITAL SCANNER // Click ANY country to dynamically compute regional neighbors & powers',
    'Target country glows GOLD // Press H to hide/show HUD'
  ],
  camera: { lat: 48, lng: 15, altitude: 1.9 }
};

const $ = id => document.getElementById(id);
let globe, data, filter, activeRegion = null, countries = [], uiHidden = false;
const registry = new Map([['sample', SAMPLE]]);
function status(s) { $('status').textContent = s; }
function text(tag, value, parent) {
  const el = document.createElement(tag);
  el.textContent = String(value);
  parent.append(el);
  return el;
}

function countryName(f) {
  return f.properties?.ADMIN || f.properties?.name || f.properties?.NAME || '';
}

function featureCenter(f) {
  let coords = [];
  const g = f.geometry;
  if (!g) return { lat: 20, lng: 0 };
  if (g.type === 'Polygon') coords = g.coordinates[0];
  else if (g.type === 'MultiPolygon') {
    let best = g.coordinates[0][0];
    for (const poly of g.coordinates) {
      if (poly[0].length > best.length) best = poly[0];
    }
    coords = best;
  }
  let lat = 0, lng = 0;
  for (const [x, y] of coords) { lng += x; lat += y; }
  return coords.length ? { lat: lat / coords.length, lng: lng / coords.length } : { lat: 20, lng: 0 };
}

function distDeg(a, b) {
  const dLat = a.lat - b.lat;
  const dLng = (a.lng - b.lng) * Math.cos(((a.lat + b.lat) / 2) * Math.PI / 180);
  return Math.hypot(dLat, dLng);
}

function buildAutoRegion(name, f) {
  const center = featureCenter(f);
  const neighbors = countries
    .map(other => ({ name: countryName(other), center: featureCenter(other) }))
    .filter(o => o.name && o.name !== name && o.name !== 'Antarctica')
    .map(o => ({ ...o, dist: distDeg(center, o.center) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 4);

  const customCats = neighbors.map((n, idx) => ({
    id: n.name,
    name: n.name,
    color: PALETTE[idx % PALETTE.length]
  }));

  const weights = new Array(40, 28, 18, 14);
  const scoreObj = {};
  neighbors.forEach((n, idx) => { scoreObj[n.name] = weights[idx] || 10; });

  return {
    id: name.toLowerCase().replace(/\s+/g, '_'),
    name: name,
    country: name,
    lat: center.lat,
    lng: center.lng,
    metrics: { Target: name, 'Detected Neighbors': neighbors.length, Scan: 'Dynamic Regional Proximity' },
    customCategories: customCats,
    scores: {
      total: scoreObj,
      infrastructure: scoreObj,
      economy: scoreObj,
      diplomacy: scoreObj
    },
    arcs: neighbors.map((n, idx) => ({
      origin: { lat: n.center.lat, lng: n.center.lng, name: n.name },
      destLat: center.lat,
      destLng: center.lng,
      category: n.name,
      color: PALETTE[idx % PALETTE.length],
      value: +(8.0 - idx * 1.3).toFixed(1)
    }))
  };
}

function selectRegion(reg) {
  activeRegion = reg;
  renderUI();
  renderLayers();
  if (reg && globe) {
    globe.pointOfView({ lat: reg.lat, lng: reg.lng, altitude: 1.35 }, 900);
    status('Target locked: ' + reg.name.toUpperCase() + ' // Regional vectors active');
  }
}

function renderUI() {
  $('datasetTitle').textContent = data.title;
  $('description').textContent = data.description || '';

  $('filters').replaceChildren();
  for (const f of data.filters) {
    const b = text('button', f.name, $('filters'));
    b.classList.toggle('active', f.id === filter);
    b.setAttribute('aria-pressed', String(f.id === filter));
    b.onclick = () => { filter = f.id; renderUI(); renderLayers(); };
  }

  $('locations').replaceChildren();
  const resetBtn = text('button', '◎ Global Overview', $('locations'));
  resetBtn.onclick = () => {
    activeRegion = null;
    renderUI();
    renderLayers();
    if (globe && data.camera) globe.pointOfView(data.camera, 900);
    status('Global view · Click any country on the globe');
  };

  for (const r of data.regions) {
    const b = text('button', '◈ ' + r.name, $('locations'));
    if (activeRegion && activeRegion.id === r.id) b.classList.add('active');
    b.onclick = () => selectRegion(r);
  }

  const catList = activeRegion?.customCategories || data.categories;
  const currentScores = activeRegion?.scores?.[filter] || {};
  const activeCats = catList.filter(c => (currentScores[c.id] || 0) > 0);
  const total = activeCats.reduce((sum, c) => sum + (currentScores[c.id] || 0), 0);

  $('legend').replaceChildren();
  $('bar').replaceChildren();
  for (const c of activeCats) {
    const val = currentScores[c.id] || 0;
    const pct = total ? (100 * val) / total : 0;
    const label = text('span', '', $('legend'));
    const dot = document.createElement('i');
    dot.style.background = c.color;
    label.append(dot, document.createTextNode(`${c.name} ${pct.toFixed(1)}%`));

    const segment = document.createElement('div');
    segment.style.width = pct + '%';
    segment.style.background = c.color;
    $('bar').append(segment);
  }

  $('selectionTitle').textContent = activeRegion ? activeRegion.name + ' (GOLD TARGET)' : 'Select any country';
  $('metrics').replaceChildren();
  const metrics = activeRegion ? activeRegion.metrics || {} : { 'Preset Scenarios': data.regions.length, 'Interactive': 'Click any country' };
  for (const [k, v] of Object.entries(metrics)) {
    const row = text('div', '', $('metrics'));
    row.className = 'metric';
    text('span', k, row);
    text('b', typeof v === 'object' ? JSON.stringify(v) : v, row);
  }

  $('ticker').textContent = data.ticker.join('  //  ');
}
function isTargetCountry(f) {
  if (!activeRegion) return false;
  const name = countryName(f);
  return name === activeRegion.country || name === activeRegion.name;
}

function renderLayers() {
  if (!globe) return;

  globe
    .polygonsData(countries)
    .polygonAltitude(f => (isTargetCountry(f) ? 0.015 : 0.002))
    .polygonCapColor(f => (isTargetCountry(f) ? 'rgba(255, 215, 0, 0.42)' : 'rgba(6, 18, 32, 0.88)'))
    .polygonSideColor(f => (isTargetCountry(f) ? 'rgba(255, 215, 0, 0.7)' : 'rgba(0, 240, 255, 0.12)'))
    .polygonStrokeColor(f => (isTargetCountry(f) ? '#ffd700' : 'rgba(0, 240, 255, 0.35)'))
    .onPolygonClick(f => {
      const name = countryName(f);
      if (!name) return;
      const preset = data.regions.find(r => r.country === name || r.name === name);
      selectRegion(preset || buildAutoRegion(name, f));
    });

  const activeArcs = activeRegion ? (activeRegion.arcs || []) : [];
  const catList = activeRegion?.customCategories || data.categories;
  const max = Math.max(1, ...activeArcs.map(a => a.value));
  const arcs = activeArcs.map(a => {
    const cat = catList.find(c => c.id === a.category);
    return {
      ...a,
      startLat: a.origin.lat,
      startLng: a.origin.lng,
      endLat: a.destLat ?? activeRegion.lat,
      endLng: a.destLng ?? activeRegion.lng,
      color: a.color || (cat ? cat.color : '#38bdf8')
    };
  });

  globe
    .arcsData(arcs)
    .arcColor('color')
    .arcStroke(a => 0.45 + 0.65 * (a.value / max))
    .arcAltitude(a => 0.08 + 0.16 * (a.value / max))
    .arcDashLength(0.55)
    .arcDashGap(0.35)
    .arcDashInitialGap(() => Math.random())
    .arcDashAnimateTime(a => 1600 + 1200 * (1 - a.value / max))
    .arcsTransitionDuration(700);

  const badges = activeArcs.map(a => {
    const cat = catList.find(c => c.id === a.category);
    return {
      lat: a.origin.lat,
      lng: a.origin.lng,
      alt: 0.025,
      color: a.color || (cat ? cat.color : '#38bdf8'),
      flag: FLAGS[a.category] || '',
      label: `${a.origin.name} +${a.value.toFixed(1)}`
    };
  });

  globe
    .htmlElementsData(badges)
    .htmlLat('lat')
    .htmlLng('lng')
    .htmlAltitude('alt')
    .htmlElement(d => {
      const el = document.createElement('div');
      el.style.cssText = 'display:flex;align-items:center;gap:5px;background:rgba(4,10,20,0.92);border:1px solid ' + d.color + ';color:#fff;padding:3px 7px;border-radius:4px;font:700 10px monospace;white-space:nowrap;box-shadow:0 0 8px rgba(0,0,0,0.9);';
      el.innerHTML = d.flag + '<span>' + d.label + '</span>';
      return el;
    });
}

function loadDataset(d) {
  data = d;
  filter = data.filters[0].id;
  activeRegion = data.regions[0] || null;
  renderUI();
  renderLayers();
  if (globe && activeRegion) {
    globe.pointOfView({ lat: activeRegion.lat, lng: activeRegion.lng, altitude: 1.45 }, 900);
  }
  status('Ready · Click any country on the globe');
}

function createDarkEarthTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 32;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#030812';
  ctx.fillRect(0, 0, 64, 32);
  return c.toDataURL();
}

function applyStarfieldToContainer(el) {
  el.style.backgroundColor = '#010308';
  el.style.backgroundImage = [
    'radial-gradient(1px 1px at 8% 12%, #ffffff, transparent)',
    'radial-gradient(1.5px 1.5px at 22% 68%, #bae6fd, transparent)',
    'radial-gradient(1px 1px at 39% 25%, #ffffff, transparent)',
    'radial-gradient(1.5px 1.5px at 63% 14%, #e0f2fe, transparent)',
    'radial-gradient(1px 1px at 78% 52%, #ffffff, transparent)',
    'radial-gradient(1.5px 1.5px at 88% 81%, #bae6fd, transparent)',
    'radial-gradient(1px 1px at 16% 84%, #ffffff, transparent)',
    'radial-gradient(1px 1px at 51% 61%, #e0f2fe, transparent)',
    'radial-gradient(1.2px 1.2px at 72% 33%, #ffffff, transparent)',
    'radial-gradient(1px 1px at 33% 91%, #bae6fd, transparent)'
  ].join(',');
  el.style.backgroundSize = '380px 380px';
}

function toggleUI() {
  uiHidden = !uiHidden;
  document.querySelectorAll('header, nav, section, aside, footer').forEach(el => {
    el.style.display = uiHidden ? 'none' : '';
  });
  const showBtn = $('showUiBtn');
  if (showBtn) showBtn.hidden = !uiHidden;
}

function init() {
  if (typeof Globe !== 'function') {
    status('Globe library missing. Check globe.gl script in index.html.');
    return;
  }
  try {
    const container = $('globe');
    applyStarfieldToContainer(container);

    globe = Globe({ rendererConfig: { alpha: true, antialias: true } })(container)
      .backgroundColor('rgba(0,0,0,0)')
      .globeImageUrl(createDarkEarthTexture())
      .showAtmosphere(true)
      .atmosphereColor('#00f0ff')
      .atmosphereAltitude(0.16);

    const resize = () => {
      globe.width(container.clientWidth || window.innerWidth);
      globe.height(container.clientHeight || window.innerHeight);
    };
    resize();
    window.addEventListener('resize', resize);

    loadDataset(SAMPLE);

    const topoScript = document.createElement('script');
    topoScript.src = ['https:', '', 'cdn.jsdelivr.net', 'npm', 'topojson-client@3', 'dist', 'topojson-client.min.js'].join('/');
    topoScript.onload = () => {
      const mapUrl = ['https:', '', 'cdn.jsdelivr.net', 'npm', 'world-atlas@2', 'countries-110m.json'].join('/');
      fetch(mapUrl)
        .then(r => (r.ok ? r.json() : null))
        .then(world => {
          if (world && window.topojson) {
            countries = window.topojson.feature(world, world.objects.countries).features;
            renderLayers();
          }
        })
        .catch(() => {});
    };
    document.head.appendChild(topoScript);
  } catch (err) {
    status('WebGL Error: ' + err.message);
  }
}

$('datasets').onchange = e => {
  const ds = registry.get(e.target.value);
  if (ds) loadDataset(ds);
};

$('file').onchange = async e => {
  const f = e.target.files?.[0];
  if (!f) return;
  try {
    const json = JSON.parse(await f.text());
    const id = json.id || f.name;
    registry.set(id, json);
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = json.title || f.name;
    $('datasets').append(opt);
    $('datasets').value = id;
    loadDataset(json);
  } catch (err) {
    status('Invalid JSON: ' + err.message);
  }
};

$('cropToggle').onclick = e => {
  const hidden = !$('crop').hidden;
  $('crop').hidden = hidden;
  e.target.setAttribute('aria-pressed', String(!hidden));
};

$('panelToggle').onclick = e => {
  const hidden = !$('panel').hidden;
  $('panel').hidden = hidden;
  e.target.setAttribute('aria-expanded', String(!hidden));
};

if ($('uiToggle')) $('uiToggle').onclick = toggleUI;
if ($('showUiBtn')) $('showUiBtn').onclick = toggleUI;
window.addEventListener('keydown', e => {
  if ((e.key === 'h' || e.key === 'H') && document.activeElement.tagName !== 'INPUT') toggleUI();
});

window.addEventListener('DOMContentLoaded', init);
