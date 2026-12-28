'use strict';

/* Georbit web v1 — real scenario values, 28 Dec 2026.
   Percentages are a composite estimate from various independent sources.
   Pressurers are chosen from the real current situation; negligible ones omitted. */

const NATO_FLAG = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="54"><rect width="80" height="54" fill="#002147"/>' +
  '<circle cx="40" cy="27" r="14" fill="none" stroke="#fff" stroke-width="2.5"/>' +
  '<path d="M40 5 L44 23 L62 27 L44 31 L40 49 L36 31 L18 27 L36 23 Z" fill="#fff"/></svg>');

const ACTORS = {
  USA:     { name:'USA',     capital:[38.90,-77.04], flag:'https://flagcdn.com/w80/us.png', colors:['#3c3b6e','#ffffff','#b22234'], country:'United States of America', wave:'#ff4d4d' },
  Denmark: { name:'Denmark', capital:[55.68,12.57],  flag:'https://flagcdn.com/w80/dk.png', colors:['#c8102e','#ffffff','#c8102e'], country:'Denmark', wave:'#ff3355' },
  EU:      { name:'EU',      capital:[50.85,4.35],   flag:'https://flagcdn.com/w80/eu.png', colors:['#003399','#ffcc00','#003399'], country:null, group:'eu', wave:'#ffcc00' },
  'EU/NATO':{ name:'EU/NATO',capital:[50.85,4.35],   flag:'https://flagcdn.com/w80/eu.png', colors:['#003399','#ffcc00','#ffffff'], country:null, group:'eunato', wave:'#ffcc00' },
  NATO:    { name:'NATO',    capital:[50.88,4.42],   flag:NATO_FLAG, colors:['#002147','#ffffff','#002147'], country:null, group:'nato', wave:'#7fd4ff' },
  China:   { name:'China',   capital:[39.90,116.40], flag:'https://flagcdn.com/w80/cn.png', colors:['#de2910','#ffde00','#de2910'], country:'China', wave:'#ffde00' },
  Russia:  { name:'Russia',  capital:[55.76,37.62],  flag:'https://flagcdn.com/w80/ru.png', colors:['#ffffff','#0039a6','#d52b1e'], country:'Russia', wave:'#ff4d4d' },
  'EU/Mexico':{ name:'EU/Mexico', capital:[19.43,-99.13], flag:'https://flagcdn.com/w80/mx.png', colors:['#006847','#ffffff','#ce1126'], country:'Mexico', wave:'#2ee66b' }
};

const TABS = [
  { id:'total',     name:'Total Influence' },
  { id:'military',  name:'Military & Bases' },
  { id:'economy',   name:'Economy & Trade' },
  { id:'diplomacy', name:'Diplomacy' }
];

/* Real pressurers only, per tab; every tab sums to 100%.
   Greenland: US annexation/tariff pressure and expanded military footprint,
   Danish sovereignty and block grant, EU/NATO Arctic backing. Chinese and
   Russian pressure is indirect/negligible, so omitted.
   Cuba: US strike, oil blockade and sanctions dominate; Russian oil and
   Chinese support are real but far smaller; Iran only condemned, omitted.
   Other countries: click marks gold focus; pressure added only when confirmed. */
const SCENARIOS = {
  greenland: {
    name:'Greenland', country:'Greenland', capital:[64.18,-51.72], view:{lat:58,lng:-38,altitude:1.55},
    question:'Who is pressuring Greenland?',
    values:{
      total:     { USA:55, Denmark:30, 'EU/NATO':15 },
      military:  { USA:65, Denmark:20, NATO:15 },
      economy:   { Denmark:55, EU:25, USA:20 },
      diplomacy: { Denmark:45, USA:35, EU:20 }
    }
  },
  cuba: {
    name:'Cuba', country:'Cuba', capital:[23.11,-82.37], view:{lat:26,lng:-78,altitude:1.35},
    question:'Who is pressuring Cuba?',
    values:{
      total:     { USA:82, Russia:8, China:7, 'EU/Mexico':3 },
      military:  { USA:94, Russia:4, China:2 },
      economy:   { USA:72, China:13, Russia:9, 'EU/Mexico':6 },
      diplomacy: { USA:58, China:20, Russia:16, 'EU/Mexico':6 }
    }
  }
};

const EU_COUNTRIES = new Set(['Austria','Belgium','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Netherlands','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden']);
const NATO_COUNTRIES = new Set(['Albania','Belgium','Bulgaria','Canada','Croatia','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Iceland','Italy','Latvia','Lithuania','Luxembourg','Montenegro','Netherlands','North Macedonia','Norway','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden','Turkey','United Kingdom','United States of America']);

const $ = id => document.getElementById(id);
let globe, countries = [], focusId = 'greenland', customFocus = null, tabId = 'total';
let altitude = 1.55, idleTimer = null, currentArcs = [], zoomTimer = null;
let waveSeeds = [], wavePoints = [], waveAnimStarted = false;

function countryName(f){ return f.properties?.ADMIN || f.properties?.name || f.properties?.NAME || ''; }
function iso2(f){ const c = f.properties?.ISO_A2; return (c && c !== '-99') ? c.toLowerCase() : null; }
function centerOf(f){
  const g = f.geometry; if(!g) return null;
  const polys = g.type === 'Polygon' ? [g.coordinates] : (g.type === 'MultiPolygon' ? g.coordinates : []);
  let best = null;
  for(const p of polys){ if(!best || p[0].length > best.length) best = p[0]; }
  if(!best) return null;
  let x=0,y=0; for(const [lng,lat] of best){ x+=lng; y+=lat; }
  return { lat:y/best.length, lng:x/best.length };
}
function scenario(){ return customFocus || SCENARIOS[focusId]; }
function values(){ return scenario().values?.[tabId] || {}; }
function sortedValues(){ return Object.entries(values()).sort((a,b)=>b[1]-a[1]); }
function mainActor(){ const v = sortedValues(); return v.length ? v[0][0] : null; }
function actorCountries(actor){
  if(!actor) return [];
  if(actor.country) return [actor.country];
  if(actor.group === 'eu') return [...EU_COUNTRIES];
  if(actor.group === 'nato') return [...NATO_COUNTRIES];
  if(actor.group === 'eunato') return [...new Set([...EU_COUNTRIES, ...NATO_COUNTRIES])];
  return [];
}

/* Flag fill: canvas texture clipped by the country polygon shape.
   Falls back to flag-inspired cap colors if the material hook is unavailable. */
const flagCanvasCache = {};
function flagTexture(kind){
  if(flagCanvasCache[kind]) return flagCanvasCache[kind];
  const c = document.createElement('canvas'); c.width = 256; c.height = 170;
  const x = c.getContext('2d');
  if(kind === 'denmark'){
    x.fillStyle = '#c8102e'; x.fillRect(0,0,256,170);
    x.fillStyle = '#ffffff'; x.fillRect(72,0,34,170); x.fillRect(0,68,256,34);
  } else if(kind === 'eu'){
    x.fillStyle = '#003399'; x.fillRect(0,0,256,170);
    x.fillStyle = '#ffcc00';
    for(let i=0;i<12;i++){ const a = i/12*Math.PI*2 - Math.PI/2;
      x.beginPath(); x.arc(128+Math.cos(a)*52, 85+Math.sin(a)*52, 9, 0, Math.PI*2); x.fill(); }
  } else if(kind === 'nato'){
    x.fillStyle = '#002147'; x.fillRect(0,0,256,170);
    x.strokeStyle = '#ffffff'; x.lineWidth = 7;
    x.beginPath(); x.arc(128,85,46,0,Math.PI*2); x.stroke();
    x.beginPath();
    x.moveTo(128,18); x.lineTo(142,72); x.lineTo(196,85); x.lineTo(142,98); x.lineTo(128,152);
    x.lineTo(114,98); x.lineTo(60,85); x.lineTo(114,72); x.closePath();
    x.fillStyle = '#ffffff'; x.fill();
  }
  flagCanvasCache[kind] = c;
  return c;
}
function capMaterial(kind){
  try{
    const THREE = window.THREE || null;
    if(!THREE) return null;
    const tex = new THREE.CanvasTexture(flagTexture(kind));
    return new THREE.MeshLambertMaterial({ map:tex, transparent:true, opacity:0.92 });
  }catch(e){ return null; }
}

/* Contextual flag fills (Bo, 28 Dec 2026): group colors appear only when
   they are the center of attention. Viewing a non-EU/NATO country means no
   blue EU/NATO and no red Greenland/Denmark. EU blue only when viewing an
   EU country (or Greenland/Denmark context); NATO fill only on the Military
   tab when the focus/context is NATO; Danish red only for Greenland/Denmark
   focus/context. Focus country itself stays gold. */
function fillKind(name){
  if(name === scenario().country) return null; /* focus gold overrides flag fill */
  const focus = scenario().country;
  const danishContext = focus === 'Greenland' || focus === 'Denmark';
  const euContext = danishContext || EU_COUNTRIES.has(focus);
  const natoContext = danishContext || NATO_COUNTRIES.has(focus);
  if(danishContext && (name === 'Greenland' || name === 'Denmark')) return 'denmark';
  if(tabId === 'military' && natoContext && NATO_COUNTRIES.has(name)) return 'nato';
  if(tabId !== 'military' && euContext && EU_COUNTRIES.has(name)) return 'eu';
  if(tabId === 'military' && euContext && !natoContext && EU_COUNTRIES.has(name)) return 'eu';
  return null;
}
function capColor(f){
  const name = countryName(f);
  if(name === scenario().country) return 'rgba(255,215,0,0.62)';
  const kind = fillKind(name);
  if(kind === 'denmark') return 'rgba(200,16,46,0.78)';
  if(kind === 'eu') return 'rgba(0,51,153,0.72)';
  if(kind === 'nato') return 'rgba(0,33,71,0.82)';
  return 'rgba(10,42,67,0.72)'; /* main pressurer is NOT filled, border only */
}
function strokeColor(f){
  const name = countryName(f);
  if(name === scenario().country) return '#ffd700';
  const main = ACTORS[mainActor()];
  if(main && actorCountries(main).includes(name)) return '#ffd700';
  return 'rgba(0,240,255,0.55)';
}

/* Thick border lines drawn as paths: gold focus border, and main pressurer
   emphasis as border line only (whole country is never colored). */
function borderPaths(names, stroke){
  const wanted = new Set(names), paths = [];
  for(const f of countries){
    if(!wanted.has(countryName(f))) continue;
    const g = f.geometry; if(!g) continue;
    const polys = g.type === 'Polygon' ? [g.coordinates] : (g.type === 'MultiPolygon' ? g.coordinates : []);
    for(const poly of polys) for(const ring of poly){
      if(ring.length > 2) paths.push({ coords:ring.map(([lng,lat]) => [lat,lng]), stroke });
    }
  }
  return paths;
}
function renderBorders(){
  const main = ACTORS[mainActor()];
  const mainNames = main ? actorCountries(main).filter(n => n !== scenario().country) : [];
  const mainStroke = main && main.country ? 2.6 : 1.4;
  const paths = [
    ...borderPaths(mainNames, mainStroke),
    ...borderPaths([scenario().country], 3.2)
  ];
  globe.pathsData(paths)
    .pathPoints(d => d.coords)
    .pathPointLat(p => p[0]).pathPointLng(p => p[1]).pathPointAlt(0.02)
    .pathColor(() => '#ffd700')
    .pathStroke(d => d.stroke)
    .pathDashLength(1).pathDashGap(0);
}

function renderPolygons(){
  globe.polygonsData(countries)
    .polygonCapColor(capColor)
    .polygonSideColor(() => 'rgba(0,240,255,0.08)')
    .polygonStrokeColor(strokeColor)
    .polygonAltitude(f => countryName(f) === scenario().country ? 0.035 : 0.012)
    .polygonLabel(f => countryName(f));
  if(globe.polygonCapMaterial){
    globe.polygonCapMaterial(f => {
      const kind = fillKind(countryName(f));
      return kind ? capMaterial(kind) : null;
    });
  }
  renderBorders();
}

function arcStrokeWidth(d){
  /* Arrows thin out strongly as you zoom in. Percentage grows the line
     gently (square root, hard cap) so a short high-percentage arc like
     USA 82% -> Cuba never becomes a huge ribbon crossing borders, while
     Denmark 30% -> Greenland keeps its nice thinner look. */
  const base = Math.min(0.72, 0.16 + Math.sqrt(d.pct) / 16);
  const zoomThin = Math.pow(Math.max(0.10, Math.min(1, altitude / 1.35)), 1.35);
  return Math.max(0.035, base * zoomThin);
}
function arcAltitudeFor(a, sc, pct){
  /* Low arcs, scaled by distance: short arcs stay low and inside the
     picture, long arcs rise a little. Never a tall wall over borders. */
  const rad = Math.PI / 180;
  const dLat = (sc.capital[0] - a.capital[0]) * rad;
  const dLng = (sc.capital[1] - a.capital[1]) * rad;
  const h = Math.sin(dLat/2)**2 + Math.cos(a.capital[0]*rad) * Math.cos(sc.capital[0]*rad) * Math.sin(dLng/2)**2;
  const distDeg = 2 * Math.asin(Math.min(1, Math.sqrt(h))) / rad;
  return Math.min(0.20, 0.035 + distDeg / 420 + pct / 4000);
}
function hexToRgba(hex, alpha){
  const c = hex.replace('#','');
  const r = parseInt(c.substr(0,2),16), g = parseInt(c.substr(2,2),16), b = parseInt(c.substr(4,2),16);
  return `rgba(${r},${g},${b},${alpha})`;
}
function slerpLatLng(aLat,aLng,bLat,bLng,t){
  const rad = Math.PI/180;
  const toVec = (lat,lng) => [
    Math.cos(lat*rad)*Math.cos(lng*rad),
    Math.cos(lat*rad)*Math.sin(lng*rad),
    Math.sin(lat*rad)
  ];
  const A = toVec(aLat,aLng), B = toVec(bLat,bLng);
  const dot = Math.max(-1, Math.min(1, A[0]*B[0]+A[1]*B[1]+A[2]*B[2]));
  const omega = Math.acos(dot);
  if(omega < 1e-6) return { lat:aLat, lng:aLng };
  const so = Math.sin(omega);
  const ka = Math.sin((1-t)*omega)/so, kb = Math.sin(t*omega)/so;
  const x = ka*A[0]+kb*B[0], y = ka*A[1]+kb*B[1], z = ka*A[2]+kb*B[2];
  return { lat:Math.asin(z)/rad, lng:Math.atan2(y,x)/rad };
}
/* Directional pressure waves (Bo, 28 Dec 2026): no red epicenter rings
   around the pressuring country. Wavefronts travel only toward the
   country being pressured, along the arc from capital to capital.
   Stronger percentage = more, larger and faster waves; main pressurer
   is the most visible. */
function updateWaves(now){
  if(!globe || !waveSeeds.length){ wavePoints = []; return; }
  const zoomScale = Math.max(0.32, Math.min(1, altitude / 1.35));
  wavePoints = [];
  for(const seed of waveSeeds){
    for(let i=0;i<seed.count;i++){
      const t = ((now/1000) * seed.speed + i/seed.count + seed.phase) % 1;
      const pos = slerpLatLng(seed.startLat, seed.startLng, seed.endLat, seed.endLng, t);
      const fade = Math.sin(Math.PI * Math.min(1, Math.max(0.04, t)));
      wavePoints.push({
        lat:pos.lat, lng:pos.lng,
        alt:0.022 + seed.altitude * Math.sin(Math.PI*t),
        radius:seed.radius * zoomScale * (0.55 + 0.45*fade),
        color:hexToRgba(seed.wave, (seed.main ? 0.95 : 0.72) * (0.25 + 0.75*fade))
      });
      /* short trailing echo behind each wavefront, still moving toward target */
      const tt = t - 0.045;
      if(tt > 0){
        const tp = slerpLatLng(seed.startLat, seed.startLng, seed.endLat, seed.endLng, tt);
        wavePoints.push({
          lat:tp.lat, lng:tp.lng,
          alt:0.022 + seed.altitude * Math.sin(Math.PI*tt),
          radius:seed.radius * 0.62 * zoomScale,
          color:hexToRgba(seed.wave, (seed.main ? 0.42 : 0.28) * fade)
        });
      }
    }
  }
  globe.pointsData(wavePoints)
    .pointLat(d => d.lat).pointLng(d => d.lng).pointAltitude(d => d.alt)
    .pointRadius(d => d.radius).pointColor(d => d.color)
    .pointResolution(10);
}
function startWaveAnimation(){
  if(waveAnimStarted) return;
  waveAnimStarted = true;
  const tick = now => { updateWaves(now); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
function renderArcs(){
  const sc = scenario(), vals = sortedValues(), main = mainActor();
  currentArcs = vals.map(([id,pct]) => {
    const a = ACTORS[id];
    return {
      startLat:a.capital[0], startLng:a.capital[1],
      endLat:sc.capital[0], endLng:sc.capital[1],
      color:a.colors, pct, main:id===main,
      altitude:arcAltitudeFor(a, sc, pct)
    };
  });
  globe.arcsData(currentArcs)
    .arcColor(d => d.color)
    .arcStroke(arcStrokeWidth)
    .arcAltitude(d => d.altitude)
    .arcDashLength(0.16).arcDashGap(0.10)
    .arcDashAnimateTime(d => d.main ? 950 : Math.max(1400, 2600 - d.pct*22));

  if(globe.ringsData) globe.ringsData([]); /* no epicenter circles */
  waveSeeds = vals.map(([id,pct], idx) => {
    const a = ACTORS[id], isMain = id===main;
    return {
      startLat:a.capital[0], startLng:a.capital[1],
      endLat:sc.capital[0], endLng:sc.capital[1],
      altitude:arcAltitudeFor(a, sc, pct),
      wave:a.wave || a.colors[a.colors.length-1],
      main:isMain,
      count:isMain ? 6 : (pct >= 20 ? 4 : 3),
      speed:(isMain ? 0.34 : 0.20) + pct/420,
      radius:Math.min(0.50, 0.20 + Math.sqrt(pct)/34) * (isMain ? 1.18 : 1),
      phase:idx * 0.23
    };
  });
  startWaveAnimation();
  updateWaves(performance.now());
}

function renderBadges(){
  const sc = scenario(), vals = sortedValues(), main = mainActor();
  const pressurerCountries = new Set();
  vals.forEach(([id]) => actorCountries(ACTORS[id]).forEach(n => pressurerCountries.add(n)));
  /* Badge with flag + name + percentage stands ON the pressuring country,
     at its capital, so the focus country stays clear and readable. */
  const badges = vals.map(([id,pct]) => ({
    lat:ACTORS[id].capital[0], lng:ACTORS[id].capital[1],
    id, pct, main:id===main, kind:'badge'
  }));
  const small = countries.map(f => {
    const c = centerOf(f), code = iso2(f), name = countryName(f);
    if(!c || !code || name === sc.country || pressurerCountries.has(name)) return null;
    if(Math.abs(c.lat) > 78) return null;
    return { lat:c.lat, lng:c.lng, code, kind:'small' };
  }).filter(Boolean);
  globe.htmlElementsData([...small, ...badges])
    .htmlLat(d => d.lat).htmlLng(d => d.lng)
    .htmlAltitude(0.045)
    .htmlElement(d => {
      const el = document.createElement('div');
      if(d.kind === 'small'){
        el.innerHTML = `<img class="smallFlag" src="https://flagcdn.com/w40/${d.code}.png" alt="">`;
      } else {
        const a = ACTORS[d.id];
        el.innerHTML = `<div class="flagBadge${d.main?' main':''}"><img src="${a.flag}" alt="${a.name} flag"><span>${a.name} ${d.pct}%</span></div>`;
      }
      return el;
    });
  renderLegend(vals, main);
}

function renderLegend(vals, main){
  if(!vals.length){
    $('legend').innerHTML = '<span class="legendItem">Following this situation — pressure is added when confirmed by independent sources.</span>';
    return;
  }
  $('legend').innerHTML = vals.map(([id,pct]) => {
    const a = ACTORS[id];
    return `<span class="legendItem${id===main?' main':''}"><img src="${a.flag}" alt="${a.name} flag">${a.name} <b>${pct}%</b></span>`;
  }).join('');
}

function renderAll(){ renderPolygons(); renderArcs(); renderBadges(); }

function renderTabs(){
  $('tabs').innerHTML = TABS.map(t =>
    `<button data-tab="${t.id}" class="${t.id===tabId?'active':''}">${t.name}</button>`).join('');
  $('tabs').querySelectorAll('button').forEach(b => b.onclick = () => {
    tabId = b.dataset.tab; renderTabs(); renderAll(); wakeUI();
  });
}

function setFocus(id, move = true){
  focusId = id; customFocus = null;
  const sc = SCENARIOS[id];
  $('question').textContent = sc.question;
  $('hint').textContent = 'Click any country and see who is pressuring it.';
  document.querySelectorAll('[data-focus]').forEach(b =>
    b.classList.toggle('active', b.dataset.focus === id));
  renderAll();
  if(move) globe.pointOfView(sc.view, 0); /* settle directly, no travel animation */
}

function setCustomFocus(name, center){
  customFocus = {
    name, country:name, capital:[center.lat, center.lng],
    view:{ lat:center.lat, lng:center.lng, altitude:1.35 },
    question:`Who is pressuring ${name}?`, values:null
  };
  $('question').textContent = customFocus.question;
  $('hint').textContent = 'Following this situation — pressure is added when confirmed by independent sources.';
  document.querySelectorAll('[data-focus]').forEach(b => b.classList.remove('active'));
  renderAll();
  globe.pointOfView(customFocus.view, 0);
}


/* Bo's menu structure: Highlights (Greenland, Cuba) at the top of the
   country menu, search "Choose a country" below, and a second Views menu
   for future development — Global Country Pressure now, History / Religion
   / Culture / Ecology later. Choosing a country marks it gold focus; only
   Greenland/Cuba have a confirmed pressure scenario, others show the plain
   following message. */
function closeMenu(){ $('menu').hidden = true; $('menuBtn').setAttribute('aria-expanded','false'); }
function closeViews(){ $('viewsMenu').hidden = true; $('viewsBtn').setAttribute('aria-expanded','false'); }
function toggleMenu(){
  const m = $('menu'); const open = m.hidden;
  closeViews(); m.hidden = !open;
  $('menuBtn').setAttribute('aria-expanded', String(open));
  if(open) $('menuSearch').focus();
  wakeUI();
}
function toggleViews(){
  const m = $('viewsMenu'); const open = m.hidden;
  closeMenu(); m.hidden = !open;
  $('viewsBtn').setAttribute('aria-expanded', String(open));
  wakeUI();
}
function renderMenu(filter = ''){
  const q = filter.trim().toLowerCase();
  $('menuScenarios').innerHTML = Object.entries(SCENARIOS)
    .filter(([,sc]) => !q || sc.name.toLowerCase().includes(q))
    .map(([id,sc]) => `<button class="menuItem" data-menu-focus="${id}"><span>${id==='greenland'?'🇬🇱':'🇨🇺'}</span>${sc.name}<small>★ highlight</small></button>`).join('');
  const list = countries
    .map(f => ({ name:countryName(f), code:iso2(f) }))
    .filter(c => c.name && (!q || c.name.toLowerCase().includes(q)))
    .sort((a,b) => a.name.localeCompare(b.name));
  $('menuList').innerHTML = list.length ? list.map(c =>
    `<button class="menuItem" data-menu-country="${c.name.replace(/"/g,'&quot;')}">${c.code?`<img src="https://flagcdn.com/w40/${c.code}.png" alt="">`:'<span class="noFlag">🏳️</span>'}${c.name}</button>`).join('')
    : '<div class="menuItem">No country found.</div>';
  $('menuScenarios').querySelectorAll('[data-menu-focus]').forEach(b =>
    b.onclick = () => { setFocus(b.dataset.menuFocus); closeMenu(); wakeUI(); });
  $('menuList').querySelectorAll('[data-menu-country]').forEach(b =>
    b.onclick = () => {
      const name = b.dataset.menuCountry;
      const hit = Object.entries(SCENARIOS).find(([,sc]) => sc.country === name);
      if(hit) setFocus(hit[0]);
      else {
        const f = countries.find(x => countryName(x) === name);
        const c = f && centerOf(f);
        if(c) setCustomFocus(name, c);
      }
      closeMenu(); wakeUI();
    });
}

function wakeUI(){
  document.body.classList.remove('ui-hidden');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => { if(!$('menu').hidden || !$('viewsMenu').hidden) wakeUI(); else document.body.classList.add('ui-hidden'); }, 6000);
}

async function init(){
  globe = Globe()($('globe'))
    .backgroundColor('rgba(0,0,0,0)')
    .showAtmosphere(true).atmosphereColor('#00c8ff').atmosphereAltitude(0.16)
    .globeImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg');
  const controls = globe.controls();
  controls.autoRotate = true; controls.autoRotateSpeed = 0.32;
  $('globe').addEventListener('pointerdown', () => { controls.autoRotate = false; wakeUI(); }, { passive:true });
  globe.onZoom(pov => {
    altitude = pov.altitude;
    /* Badges shrink gracefully on zoom but stay readable. */
    const s = Math.max(0.68, Math.min(1.15, 0.55 + altitude * 0.3));
    document.documentElement.style.setProperty('--badge-scale', s.toFixed(2));
    clearTimeout(zoomTimer);
    zoomTimer = setTimeout(() => { if(currentArcs.length) globe.arcStroke(arcStrokeWidth); }, 30);
  });
  globe.onPolygonClick(f => {
    const name = countryName(f);
    const hit = Object.entries(SCENARIOS).find(([,sc]) => sc.country === name);
    if(hit) setFocus(hit[0]);
    else {
      const c = centerOf(f);
      if(c && name) setCustomFocus(name, c); /* gold focus, no invented pressurers */
    }
    wakeUI();
  });

  const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
  const topo = await res.json();
  const { feature } = await import('https://cdn.jsdelivr.net/npm/topojson-client@3/+esm');
  countries = feature(topo, topo.objects.countries).features
    .filter(f => countryName(f) !== 'Antarctica');

  renderTabs();
  renderMenu();
  $('menuBtn').onclick = e => { e.stopPropagation(); toggleMenu(); };
  $('menuClose').onclick = () => { closeMenu(); wakeUI(); };
  $('viewsBtn').onclick = e => { e.stopPropagation(); toggleViews(); };
  $('viewsClose').onclick = () => { closeViews(); wakeUI(); };
  $('viewGlobal').onclick = () => { closeViews(); wakeUI(); };
  $('menuSearch').addEventListener('input', e => { renderMenu(e.target.value); wakeUI(); });
  setFocus('greenland');
  wakeUI();
  ['mousemove','touchstart','click'].forEach(ev =>
    window.addEventListener(ev, wakeUI, { passive:true }));
  $('hideBtn').onclick = e => { e.stopPropagation(); document.body.classList.add('ui-hidden'); };
  document.querySelectorAll('[data-focus]').forEach(b =>
    b.onclick = () => { setFocus(b.dataset.focus); wakeUI(); });
  window.addEventListener('resize', () => {
    globe.width(window.innerWidth).height(window.innerHeight);
  });
}
init().catch(err => { $('question').textContent = 'Globe failed to load — check connection.'; console.error(err); });
