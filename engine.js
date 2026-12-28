'use strict';

/* Georbit web v1 — real scenario values, 28 Dec 2026.
   Percentages are a composite estimate from various independent sources. */

const ACTORS = {
  USA:     { name:'USA',     capital:[38.90,-77.04], flag:'https://flagcdn.com/w80/us.png', colors:['#3c3b6e','#ffffff','#b22234'], country:'United States of America' },
  Denmark: { name:'Denmark', capital:[55.68,12.57],  flag:'https://flagcdn.com/w80/dk.png', colors:['#c8102e','#ffffff','#c8102e'], country:'Denmark' },
  EU:      { name:'EU',      capital:[50.85,4.35],   flag:'https://flagcdn.com/w80/eu.png', colors:['#003399','#ffcc00','#003399'], country:null },
  'EU/NATO':{ name:'EU/NATO',capital:[50.85,4.35],   flag:'https://flagcdn.com/w80/eu.png', colors:['#003399','#ffcc00','#ffffff'], country:null },
  NATO:    { name:'NATO',    capital:[50.88,4.42],   flag:'https://flagcdn.com/w80/eu.png', colors:['#002147','#ffffff','#002147'], country:null },
  China:   { name:'China',   capital:[39.90,116.40], flag:'https://flagcdn.com/w80/cn.png', colors:['#de2910','#ffde00','#de2910'], country:'China' },
  Russia:  { name:'Russia',  capital:[55.76,37.62],  flag:'https://flagcdn.com/w80/ru.png', colors:['#ffffff','#0039a6','#d52b1e'], country:'Russia' },
  Iran:    { name:'Iran',    capital:[35.69,51.39],  flag:'https://flagcdn.com/w80/ir.png', colors:['#239f40','#ffffff','#da0000'], country:'Iran' },
  'EU/Mexico':{ name:'EU/Mexico', capital:[19.43,-99.13], flag:'https://flagcdn.com/w80/mx.png', colors:['#006847','#ffffff','#ce1126'], country:'Mexico' }
};

const TABS = [
  { id:'total',     name:'Total Influence' },
  { id:'military',  name:'Military & Bases' },
  { id:'economy',   name:'Economy & Trade' },
  { id:'diplomacy', name:'Diplomacy' }
];

const SCENARIOS = {
  greenland: {
    name:'Greenland', country:'Greenland', capital:[64.18,-51.72], view:{lat:58,lng:-38,altitude:1.55},
    question:'Who is pressuring Greenland?',
    values:{
      total:     { USA:48, Denmark:32, 'EU/NATO':12, China:5, Russia:3 },
      military:  { USA:62, Denmark:20, 'EU/NATO':13, Russia:5 },
      economy:   { Denmark:55, EU:20, USA:15, China:10 },
      diplomacy: { Denmark:40, USA:35, EU:20, China:3, Russia:2 }
    }
  },
  cuba: {
    name:'Cuba', country:'Cuba', capital:[23.11,-82.37], view:{lat:26,lng:-78,altitude:1.35},
    question:'Who is pressuring Cuba?',
    values:{
      total:     { USA:78, Russia:9, China:8, Iran:3, 'EU/Mexico':2 },
      military:  { USA:92, Russia:4, China:3, Iran:1 },
      economy:   { USA:70, China:12, Russia:10, 'EU/Mexico':8 },
      diplomacy: { USA:55, China:20, Russia:15, Iran:5, 'EU/Mexico':5 }
    }
  }
};

const EU_COUNTRIES = new Set(['Austria','Belgium','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Netherlands','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden']);
const NATO_COUNTRIES = new Set(['Albania','Belgium','Bulgaria','Canada','Croatia','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Iceland','Italy','Latvia','Lithuania','Luxembourg','Montenegro','Netherlands','North Macedonia','Norway','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden','Turkey','United Kingdom','United States of America']);

const $ = id => document.getElementById(id);
let globe, countries = [], focusId = 'greenland', tabId = 'total', altitude = 1.55, idleTimer = null;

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
    const THREE = window.THREE || (globe && globe.scene && null);
    if(!THREE) return null;
    const tex = new THREE.CanvasTexture(flagTexture(kind));
    return new THREE.MeshLambertMaterial({ map:tex, transparent:true, opacity:0.92 });
  }catch(e){ return null; }
}

function fillKind(name){
  const sc = SCENARIOS[focusId];
  if(name === 'Greenland' || name === 'Denmark') return 'denmark';
  if(tabId === 'military' && NATO_COUNTRIES.has(name)) return 'nato';
  if(EU_COUNTRIES.has(name)) return 'eu';
  return null;
}
function mainActor(){
  const vals = SCENARIOS[focusId].values[tabId];
  return Object.entries(vals).sort((a,b)=>b[1]-a[1])[0][0];
}
function capColor(f){
  const name = countryName(f), sc = SCENARIOS[focusId];
  if(name === sc.country) return 'rgba(255,215,0,0.55)';
  const kind = fillKind(name);
  if(kind === 'denmark') return 'rgba(200,16,46,0.78)';
  if(kind === 'eu') return 'rgba(0,51,153,0.72)';
  if(kind === 'nato') return 'rgba(0,33,71,0.82)';
  const main = ACTORS[mainActor()];
  if(main && main.country === name) return 'rgba(255,215,0,0.34)';
  return 'rgba(10,42,67,0.72)';
}
function strokeColor(f){
  const name = countryName(f), sc = SCENARIOS[focusId];
  if(name === sc.country) return '#ffd700';
  const main = ACTORS[mainActor()];
  if(main && main.country === name) return '#ffd700';
  return 'rgba(0,240,255,0.55)';
}

function renderPolygons(){
  globe.polygonsData(countries)
    .polygonCapColor(capColor)
    .polygonSideColor(() => 'rgba(0,240,255,0.08)')
    .polygonStrokeColor(strokeColor)
    .polygonAltitude(f => countryName(f) === SCENARIOS[focusId].country ? 0.035 : 0.012)
    .polygonLabel(f => countryName(f));
  if(globe.polygonCapMaterial){
    globe.polygonCapMaterial(f => {
      const kind = fillKind(countryName(f));
      return kind ? capMaterial(kind) : null;
    });
  }
}

function renderArcsAndBadges(){
  const sc = SCENARIOS[focusId];
  const vals = Object.entries(sc.values[tabId]).sort((a,b)=>b[1]-a[1]);
  const main = vals[0][0];
  const zoomThin = Math.max(0.35, Math.min(1.15, altitude / 1.5));
  const arcs = vals.map(([id,pct]) => {
    const a = ACTORS[id];
    return {
      startLat:a.capital[0], startLng:a.capital[1],
      endLat:sc.capital[0], endLng:sc.capital[1],
      color:a.colors, pct, main:id===main,
      stroke:(0.35 + pct/22) * zoomThin,
      altitude:0.10 + pct/420
    };
  });
  globe.arcsData(arcs)
    .arcColor(d => d.color)
    .arcStroke(d => d.stroke)
    .arcAltitude(d => d.altitude)
    .arcDashLength(0.55).arcDashGap(0.28)
    .arcDashAnimateTime(d => d.main ? 1400 : 2200);

  /* Pressure badges stand ON the pressured country, fanned around its capital. */
  const badges = vals.map(([id,pct],i) => {
    const ang = (i / Math.max(vals.length,1)) * Math.PI * 2 - Math.PI/2;
    const r = i === 0 ? 0 : 5.2;
    return {
      lat: sc.capital[0] + Math.sin(ang) * r * 0.62,
      lng: sc.capital[1] + Math.cos(ang) * r,
      id, pct, main:id===main, kind:'badge'
    };
  });
  const small = countries.map(f => {
    const c = centerOf(f), code = iso2(f), name = countryName(f);
    if(!c || !code || name === sc.country) return null;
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
        el.innerHTML = `<div class="flagBadge${d.main?' main':''}"><img src="${a.flag}" alt="${a.name} flag"><span>${d.pct}%</span></div>`;
      }
      return el;
    });
  renderLegend(vals, main);
}

function renderLegend(vals, main){
  $('legend').innerHTML = vals.map(([id,pct]) => {
    const a = ACTORS[id];
    return `<span class="legendItem${id===main?' main':''}"><img src="${a.flag}" alt="${a.name} flag">${a.name} <b>${pct}%</b></span>`;
  }).join('');
}

function renderTabs(){
  $('tabs').innerHTML = TABS.map(t =>
    `<button data-tab="${t.id}" class="${t.id===tabId?'active':''}">${t.name}</button>`).join('');
  $('tabs').querySelectorAll('button').forEach(b => b.onclick = () => {
    tabId = b.dataset.tab; renderTabs(); renderPolygons(); renderArcsAndBadges(); wakeUI();
  });
}

function setFocus(id, move = true){
  focusId = id;
  const sc = SCENARIOS[id];
  $('question').textContent = sc.question;
  document.querySelectorAll('[data-focus]').forEach(b =>
    b.classList.toggle('active', b.dataset.focus === id));
  renderPolygons(); renderArcsAndBadges();
  if(move) globe.pointOfView(sc.view, 0); /* settle directly, no travel animation needed */
}

function wakeUI(){
  document.body.classList.remove('ui-hidden');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => document.body.classList.add('ui-hidden'), 6000);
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
    const s = Math.max(0.45, Math.min(1.1, altitude / 1.45));
    document.documentElement.style.setProperty('--badge-scale', s.toFixed(2));
  });
  globe.onPolygonClick(f => {
    const name = countryName(f);
    if(name === 'Greenland') setFocus('greenland');
    else if(name === 'Cuba') setFocus('cuba');
    else $('hint').textContent = 'Click Greenland or Cuba and see who is pressuring them.';
    wakeUI();
  });

  const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
  const topo = await res.json();
  const { feature } = await import('https://cdn.jsdelivr.net/npm/topojson-client@3/+esm');
  countries = feature(topo, topo.objects.countries).features
    .filter(f => countryName(f) !== 'Antarctica');

  renderTabs();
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
