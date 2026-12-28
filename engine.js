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
  'EU/Mexico':{ name:'EU/Mexico', capital:[19.43,-99.13], flag:'https://flagcdn.com/w80/mx.png', colors:['#006847','#ffffff','#ce1126'], country:'Mexico', wave:'#2ee66b' },
  Ukraine: { name:"Ukraine", capital:[50.45, 30.52], flag:'https://flagcdn.com/w80/ua.png', colors:["#005bbb", "#ffd500", "#005bbb"], wave:"#ffd500", country:"Ukraine" },
  Taiwan: { name:"Taiwan", capital:[25.03, 121.56], flag:'https://flagcdn.com/w80/tw.png', colors:["#fe0000", "#000095", "#ffffff"], wave:"#fe0000", country:"Taiwan" },
  Iran: { name:"Iran", capital:[35.69, 51.39], flag:'https://flagcdn.com/w80/ir.png', colors:["#239f40", "#ffffff", "#da0000"], wave:"#da0000", country:"Iran" },
  Israel: { name:"Israel", capital:[31.77, 35.21], flag:'https://flagcdn.com/w80/il.png', colors:["#0038b8", "#ffffff", "#0038b8"], wave:"#4d8dff", country:"Israel" },
  Palestine: { name:"Palestine", capital:[31.9, 35.2], flag:'https://flagcdn.com/w80/ps.png', colors:["#000000", "#ffffff", "#007a3d", "#ce1126"], wave:"#ce1126", country:"Palestine" },
  Venezuela: { name:"Venezuela", capital:[10.48, -66.9], flag:'https://flagcdn.com/w80/ve.png', colors:["#ffcc00", "#00247d", "#cf142b"], wave:"#ffcc00", country:"Venezuela" },
  Colombia: { name:"Colombia", capital:[4.71, -74.07], flag:'https://flagcdn.com/w80/co.png', colors:["#ffcc00", "#003893", "#ce1126"], wave:"#ffcc00", country:"Colombia" },
  Sudan: { name:"Sudan", capital:[15.5, 32.56], flag:'https://flagcdn.com/w80/sd.png', colors:["#d21034", "#ffffff", "#000000", "#007229"], wave:"#d21034", country:"Sudan" },
  Ethiopia: { name:"Ethiopia", capital:[9.03, 38.74], flag:'https://flagcdn.com/w80/et.png', colors:["#078930", "#fcdd09", "#da121a"], wave:"#fcdd09", country:"Ethiopia" },
  UAE: { name:"UAE", capital:[24.45, 54.38], flag:'https://flagcdn.com/w80/ae.png', colors:["#00732f", "#ffffff", "#000000", "#ff0000"], wave:"#ff0000", country:"United Arab Emirates" },
  Egypt: { name:"Egypt", capital:[30.04, 31.24], flag:'https://flagcdn.com/w80/eg.png', colors:["#ce1126", "#ffffff", "#000000"], wave:"#ce1126", country:"Egypt" },
  Chad: { name:"Chad", capital:[12.13, 15.06], flag:'https://flagcdn.com/w80/td.png', colors:["#002654", "#fecb00", "#c60c30"], wave:"#fecb00", country:"Chad" },
  Myanmar: { name:"Myanmar", capital:[19.76, 96.17], flag:'https://flagcdn.com/w80/mm.png', colors:["#fecb00", "#34b233", "#ea2839"], wave:"#ea2839", country:"Myanmar" },
  Thailand: { name:"Thailand", capital:[13.76, 100.5], flag:'https://flagcdn.com/w80/th.png', colors:["#a51931", "#ffffff", "#2d2a4a"], wave:"#a51931", country:"Thailand" },
  SouthKorea: { name:"South Korea", capital:[37.57, 126.98], flag:'https://flagcdn.com/w80/kr.png', colors:["#ffffff", "#cd2e3a", "#0047a0"], wave:"#cd2e3a", country:"South Korea" },
  NorthKorea: { name:"North Korea", capital:[39.03, 125.75], flag:'https://flagcdn.com/w80/kp.png', colors:["#024fa2", "#ffffff", "#ed1c27"], wave:"#ed1c27", country:"North Korea" },
  Japan: { name:"Japan", capital:[35.68, 139.69], flag:'https://flagcdn.com/w80/jp.png', colors:["#ffffff", "#bc002d", "#ffffff"], wave:"#bc002d", country:"Japan" },
  India: { name:"India", capital:[28.61, 77.21], flag:'https://flagcdn.com/w80/in.png', colors:["#ff9933", "#ffffff", "#138808"], wave:"#ff9933", country:"India" },
  Pakistan: { name:"Pakistan", capital:[33.73, 73.09], flag:'https://flagcdn.com/w80/pk.png', colors:["#01411c", "#ffffff", "#01411c"], wave:"#2ee66b", country:"Pakistan" },
  Afghanistan: { name:"Afghanistan", capital:[34.53, 69.17], flag:'https://flagcdn.com/w80/af.png', colors:["#000000", "#d32011", "#007a36"], wave:"#d32011", country:"Afghanistan" },
  Saudi: { name:"Saudi Arabia", capital:[24.71, 46.68], flag:'https://flagcdn.com/w80/sa.png', colors:["#165d31", "#ffffff", "#165d31"], wave:"#2ee66b", country:"Saudi Arabia" },
  Moldova: { name:"Moldova", capital:[47.01, 28.86], flag:'https://flagcdn.com/w80/md.png', colors:["#0046ae", "#ffd200", "#cc092f"], wave:"#ffd200", country:"Moldova" },
  Romania: { name:"Romania", capital:[44.43, 26.1], flag:'https://flagcdn.com/w80/ro.png', colors:["#002b7f", "#fcd116", "#ce1126"], wave:"#fcd116", country:"Romania" },
  Georgia: { name:"Georgia", capital:[41.72, 44.78], flag:'https://flagcdn.com/w80/ge.png', colors:["#ffffff", "#ff0000", "#ffffff"], wave:"#ff0000", country:"Georgia" },
  Armenia: { name:"Armenia", capital:[40.19, 44.51], flag:'https://flagcdn.com/w80/am.png', colors:["#d90012", "#0033a0", "#f2a800"], wave:"#f2a800", country:"Armenia" },
  Azerbaijan: { name:"Azerbaijan", capital:[40.41, 49.87], flag:'https://flagcdn.com/w80/az.png', colors:["#00b5e2", "#ef3340", "#509e2f"], wave:"#ef3340", country:"Azerbaijan" },
  Turkey: { name:"Turkey", capital:[39.93, 32.86], flag:'https://flagcdn.com/w80/tr.png', colors:["#e30a17", "#ffffff", "#e30a17"], wave:"#e30a17", country:"Turkey" },
  Serbia: { name:"Serbia", capital:[44.82, 20.46], flag:'https://flagcdn.com/w80/rs.png', colors:["#c6363c", "#0c4076", "#ffffff"], wave:"#c6363c", country:"Serbia" },
  Kosovo: { name:"Kosovo", capital:[42.66, 21.17], flag:'https://flagcdn.com/w80/xk.png', colors:["#244aa5", "#d0a650", "#244aa5"], wave:"#d0a650", country:"Kosovo" },
  Bosnia: { name:"Bosnia and Herzegovina", capital:[43.86, 18.41], flag:'https://flagcdn.com/w80/ba.png', colors:["#002395", "#fecb00", "#002395"], wave:"#fecb00", country:"Bosnia and Herz." },
  Croatia: { name:"Croatia", capital:[45.81, 15.98], flag:'https://flagcdn.com/w80/hr.png', colors:["#ff0000", "#ffffff", "#171796"], wave:"#ff0000", country:"Croatia" },
  Hungary: { name:"Hungary", capital:[47.5, 19.04], flag:'https://flagcdn.com/w80/hu.png', colors:["#ce2939", "#ffffff", "#477050"], wave:"#ce2939", country:"Hungary" },
  Poland: { name:"Poland", capital:[52.23, 21.01], flag:'https://flagcdn.com/w80/pl.png', colors:["#ffffff", "#dc143c", "#dc143c"], wave:"#dc143c", country:"Poland" },
  Finland: { name:"Finland", capital:[60.17, 24.94], flag:'https://flagcdn.com/w80/fi.png', colors:["#ffffff", "#002f6c", "#ffffff"], wave:"#4d8dff", country:"Finland" },
  Sweden: { name:"Sweden", capital:[59.33, 18.07], flag:'https://flagcdn.com/w80/se.png', colors:["#006aa7", "#fecc00", "#006aa7"], wave:"#fecc00", country:"Sweden" },
  Estonia: { name:"Estonia", capital:[59.44, 24.75], flag:'https://flagcdn.com/w80/ee.png', colors:["#0072ce", "#000000", "#ffffff"], wave:"#0072ce", country:"Estonia" },
  Latvia: { name:"Latvia", capital:[56.95, 24.11], flag:'https://flagcdn.com/w80/lv.png', colors:["#9e3039", "#ffffff", "#9e3039"], wave:"#9e3039", country:"Latvia" },
  Lithuania: { name:"Lithuania", capital:[54.69, 25.28], flag:'https://flagcdn.com/w80/lt.png', colors:["#fdb913", "#006a44", "#c1272d"], wave:"#fdb913", country:"Lithuania" },
  Belarus: { name:"Belarus", capital:[53.9, 27.56], flag:'https://flagcdn.com/w80/by.png', colors:["#d22730", "#007c30", "#d22730"], wave:"#d22730", country:"Belarus" },
  Philippines: { name:"Philippines", capital:[14.6, 120.98], flag:'https://flagcdn.com/w80/ph.png', colors:["#0038a8", "#ce1126", "#fcd116"], wave:"#fcd116", country:"Philippines" },
  Mexico: { name:"Mexico", capital:[19.43, -99.13], flag:'https://flagcdn.com/w80/mx.png', colors:["#006847", "#ffffff", "#ce1126"], wave:"#ce1126", country:"Mexico" },
  Panama: { name:"Panama", capital:[8.98, -79.52], flag:'https://flagcdn.com/w80/pa.png', colors:["#ffffff", "#d21034", "#005293"], wave:"#d21034", country:"Panama" },
  Canada: { name:"Canada", capital:[45.42, -75.7], flag:'https://flagcdn.com/w80/ca.png', colors:["#ff0000", "#ffffff", "#ff0000"], wave:"#ff0000", country:"Canada" },
  Germany: { name:"Germany", capital:[52.52, 13.4], flag:'https://flagcdn.com/w80/de.png', colors:["#000000", "#dd0000", "#ffcc00"], wave:"#ffcc00", country:"Germany" },
  France: { name:"France", capital:[48.86, 2.35], flag:'https://flagcdn.com/w80/fr.png', colors:["#0055a4", "#ffffff", "#ef4135"], wave:"#ef4135", country:"France" },
  UK: { name:"UK", capital:[51.51, -0.13], flag:'https://flagcdn.com/w80/gb.png', colors:["#012169", "#ffffff", "#c8102e"], wave:"#c8102e", country:"United Kingdom" },
  Greece: { name:"Greece", capital:[37.98, 23.73], flag:'https://flagcdn.com/w80/gr.png', colors:["#0d5eaf", "#ffffff", "#0d5eaf"], wave:"#4d8dff", country:"Greece" },
  Syria: { name:"Syria", capital:[33.51, 36.29], flag:'https://flagcdn.com/w80/sy.png', colors:["#ce1126", "#ffffff", "#000000", "#007a3d"], wave:"#ce1126", country:"Syria" },
  Lebanon: { name:"Lebanon", capital:[33.89, 35.5], flag:'https://flagcdn.com/w80/lb.png', colors:["#ed1c24", "#ffffff", "#00a651"], wave:"#ed1c24", country:"Lebanon" },
  Yemen: { name:"Yemen", capital:[15.37, 44.19], flag:'https://flagcdn.com/w80/ye.png', colors:["#ce1126", "#ffffff", "#000000"], wave:"#ce1126", country:"Yemen" },
  Somalia: { name:"Somalia", capital:[2.05, 45.32], flag:'https://flagcdn.com/w80/so.png', colors:["#4189dd", "#ffffff", "#4189dd"], wave:"#4189dd", country:"Somalia" },
  Kenya: { name:"Kenya", capital:[-1.29, 36.82], flag:'https://flagcdn.com/w80/ke.png', colors:["#000000", "#bb0000", "#006600"], wave:"#bb0000", country:"Kenya" },
  Mali: { name:"Mali", capital:[12.64, -8.0], flag:'https://flagcdn.com/w80/ml.png', colors:["#14b53a", "#fcd116", "#ce1126"], wave:"#fcd116", country:"Mali" },
  Niger: { name:"Niger", capital:[13.51, 2.11], flag:'https://flagcdn.com/w80/ne.png', colors:["#e05206", "#ffffff", "#0db02b"], wave:"#e05206", country:"Niger" },
  BurkinaFaso: { name:"Burkina Faso", capital:[12.37, -1.52], flag:'https://flagcdn.com/w80/bf.png', colors:["#ef2b2d", "#009e49", "#fcd116"], wave:"#ef2b2d", country:"Burkina Faso" },
  Algeria: { name:"Algeria", capital:[36.75, 3.06], flag:'https://flagcdn.com/w80/dz.png', colors:["#006233", "#ffffff", "#d21034"], wave:"#d21034", country:"Algeria" },
  Nigeria: { name:"Nigeria", capital:[9.08, 7.49], flag:'https://flagcdn.com/w80/ng.png', colors:["#008751", "#ffffff", "#008751"], wave:"#2ee66b", country:"Nigeria" },
  DRCongo: { name:"DR Congo", capital:[-4.32, 15.31], flag:'https://flagcdn.com/w80/cd.png', colors:["#007fff", "#f7d618", "#ce1021"], wave:"#f7d618", country:"Dem. Rep. Congo" },
  Rwanda: { name:"Rwanda", capital:[-1.94, 30.06], flag:'https://flagcdn.com/w80/rw.png', colors:["#00a1de", "#fad201", "#20603d"], wave:"#fad201", country:"Rwanda" },
  Uganda: { name:"Uganda", capital:[0.35, 32.58], flag:'https://flagcdn.com/w80/ug.png', colors:["#000000", "#fcdc04", "#d90000"], wave:"#fcdc04", country:"Uganda" },
  Burundi: { name:"Burundi", capital:[-3.38, 29.36], flag:'https://flagcdn.com/w80/bi.png', colors:["#ce1126", "#ffffff", "#1eb53a"], wave:"#ce1126", country:"Burundi" },
  Eritrea: { name:"Eritrea", capital:[15.32, 38.93], flag:'https://flagcdn.com/w80/er.png', colors:["#4189dd", "#ea0437", "#12ad2b"], wave:"#ea0437", country:"Eritrea" },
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
   Broad country set added 28 Dec 2026 from real current situations; neighbors
   are never listed by default — a friendly neighbor with negligible pressure
   is omitted, only real pressure/influence is shown. Countries without a
   confirmed scenario keep the plain following message. */
const SCENARIOS = {
  greenland: {
    name:'Greenland', country:'Greenland', capital:[64.18,-51.72], view:{lat:58,lng:-38,altitude:1.55}, flag:'gl', highlight:true,
    question:'Who is pressuring Greenland?',
    values:{
      total:     { USA:55, Denmark:30, 'EU/NATO':15 },
      military:  { USA:65, Denmark:20, NATO:15 },
      economy:   { Denmark:55, EU:25, USA:20 },
      diplomacy: { Denmark:45, USA:35, EU:20 }
    }
  },
  cuba: {
    name:'Cuba', country:'Cuba', capital:[23.11,-82.37], view:{lat:26,lng:-78,altitude:1.35}, flag:'cu', highlight:true,
    question:'Who is pressuring Cuba?',
    values:{
      total:     { USA:82, Russia:8, China:7, 'EU/Mexico':3 },
      military:  { USA:94, Russia:4, China:2 },
      economy:   { USA:72, China:13, Russia:9, 'EU/Mexico':6 },
      diplomacy: { USA:58, China:20, Russia:16, 'EU/Mexico':6 }
    }
  },
  ukraine: { name:"Ukraine", country:"Ukraine", capital:[50.45, 30.52], view:{lat:49,lng:32,altitude:1.45}, flag:'ua', highlight:true, question:'Who is pressuring Ukraine?', values:{ total:{"Russia": 78, "EU": 12, "USA": 10}, military:{"Russia": 88, "NorthKorea": 7, "Belarus": 5}, economy:{"Russia": 45, "EU": 35, "USA": 20}, diplomacy:{"Russia": 55, "USA": 25, "EU": 20} } },
  taiwan: { name:"Taiwan", country:"Taiwan", capital:[25.03, 121.56], view:{lat:24,lng:121,altitude:1.25}, flag:'tw', highlight:true, question:'Who is pressuring Taiwan?', values:{ total:{"China": 72, "USA": 20, "Japan": 8}, military:{"China": 85, "USA": 15}, economy:{"China": 45, "USA": 35, "Japan": 10, "EU": 10}, diplomacy:{"China": 60, "USA": 30, "Japan": 10} } },
  iran: { name:"Iran", country:"Iran", capital:[35.69, 51.39], view:{lat:32,lng:53,altitude:1.45}, flag:'ir', highlight:true, question:'Who is pressuring Iran?', values:{ total:{"USA": 55, "Israel": 30, "EU": 15}, military:{"Israel": 55, "USA": 45}, economy:{"USA": 65, "China": 20, "EU": 15}, diplomacy:{"USA": 50, "EU": 20, "Israel": 20, "Russia": 10} } },
  israel: { name:"Israel", country:"Israel", capital:[31.77, 35.21], view:{lat:31.5,lng:35,altitude:1.15}, flag:'il', highlight:true, question:'Who is pressuring Israel?', values:{ total:{"Iran": 35, "USA": 35, "Palestine": 20, "Lebanon": 10}, military:{"Iran": 45, "Palestine": 30, "Lebanon": 25}, economy:{"USA": 60, "EU": 25, "China": 15}, diplomacy:{"USA": 55, "EU": 25, "Iran": 20} } },
  palestine: { name:"Palestine", country:"Palestine", capital:[31.9, 35.2], view:{lat:31.7,lng:35.1,altitude:1.05}, flag:'ps', highlight:true, question:'Who is pressuring Palestine?', values:{ total:{"Israel": 85, "USA": 10, "Egypt": 5}, military:{"Israel": 95, "Egypt": 5}, economy:{"Israel": 70, "USA": 15, "EU": 15}, diplomacy:{"Israel": 60, "USA": 25, "Egypt": 15} } },
  venezuela: { name:"Venezuela", country:"Venezuela", capital:[10.48, -66.9], view:{lat:8,lng:-66,altitude:1.35}, flag:'ve', highlight:true, question:'Who is pressuring Venezuela?', values:{ total:{"USA": 70, "China": 15, "Russia": 10, "Colombia": 5}, military:{"USA": 85, "Russia": 10, "China": 5}, economy:{"USA": 60, "China": 25, "Russia": 15}, diplomacy:{"USA": 55, "China": 20, "Russia": 15, "Colombia": 10} } },
  sudan: { name:"Sudan", country:"Sudan", capital:[15.5, 32.56], view:{lat:15,lng:30,altitude:1.45}, flag:'sd', highlight:true, question:'Who is pressuring Sudan?', values:{ total:{"UAE": 35, "Ethiopia": 25, "Egypt": 20, "Russia": 10, "Chad": 10}, military:{"UAE": 40, "Ethiopia": 25, "Egypt": 20, "Russia": 15}, economy:{"UAE": 45, "Egypt": 25, "China": 20, "Russia": 10}, diplomacy:{"Egypt": 35, "UAE": 30, "Ethiopia": 20, "USA": 15} } },
  myanmar: { name:"Myanmar", country:"Myanmar", capital:[19.76, 96.17], view:{lat:21,lng:96,altitude:1.35}, flag:'mm', highlight:false, question:'Who is pressuring Myanmar?', values:{ total:{"China": 45, "Thailand": 20, "India": 15, "USA": 10, "Russia": 10}, military:{"China": 40, "Russia": 25, "Thailand": 20, "India": 15}, economy:{"China": 60, "Thailand": 20, "India": 10, "EU": 10}, diplomacy:{"China": 50, "Thailand": 25, "India": 15, "USA": 10} } },
  southkorea: { name:"South Korea", country:"South Korea", capital:[37.57, 126.98], view:{lat:37,lng:128,altitude:1.2}, flag:'kr', highlight:false, question:'Who is pressuring South Korea?', values:{ total:{"NorthKorea": 45, "USA": 35, "China": 20}, military:{"NorthKorea": 60, "USA": 40}, economy:{"China": 40, "USA": 35, "Japan": 15, "EU": 10}, diplomacy:{"USA": 45, "NorthKorea": 30, "China": 25} } },
  pakistan: { name:"Pakistan", country:"Pakistan", capital:[33.73, 73.09], view:{lat:30,lng:70,altitude:1.4}, flag:'pk', highlight:false, question:'Who is pressuring Pakistan?', values:{ total:{"India": 45, "Afghanistan": 25, "China": 20, "USA": 10}, military:{"India": 55, "Afghanistan": 35, "China": 10}, economy:{"China": 45, "USA": 25, "Saudi": 15, "EU": 15}, diplomacy:{"China": 35, "India": 30, "USA": 20, "Afghanistan": 15} } },
  india: { name:"India", country:"India", capital:[28.61, 77.21], view:{lat:22,lng:79,altitude:1.55}, flag:'in', highlight:false, question:'Who is pressuring India?', values:{ total:{"China": 45, "Pakistan": 25, "USA": 20, "Russia": 10}, military:{"China": 55, "Pakistan": 35, "Russia": 10}, economy:{"China": 35, "USA": 30, "EU": 20, "Russia": 15}, diplomacy:{"USA": 35, "China": 30, "Russia": 20, "Pakistan": 15} } },
  moldova: { name:"Moldova", country:"Moldova", capital:[47.01, 28.86], view:{lat:47,lng:29,altitude:1.15}, flag:'md', highlight:false, question:'Who is pressuring Moldova?', values:{ total:{"Russia": 60, "EU": 25, "Romania": 15}, military:{"Russia": 85, "Romania": 15}, economy:{"Russia": 40, "EU": 40, "Romania": 20}, diplomacy:{"Russia": 50, "EU": 35, "Romania": 15} } },
  georgia: { name:"Georgia", country:"Georgia", capital:[41.72, 44.78], view:{lat:42,lng:44,altitude:1.2}, flag:'ge', highlight:false, question:'Who is pressuring Georgia?', values:{ total:{"Russia": 65, "EU": 20, "USA": 15}, military:{"Russia": 90, "USA": 10}, economy:{"Russia": 45, "EU": 30, "Turkey": 15, "China": 10}, diplomacy:{"Russia": 55, "EU": 30, "USA": 15} } },
  armenia: { name:"Armenia", country:"Armenia", capital:[40.19, 44.51], view:{lat:40.3,lng:45,altitude:1.1}, flag:'am', highlight:false, question:'Who is pressuring Armenia?', values:{ total:{"Azerbaijan": 40, "Russia": 35, "Turkey": 15, "USA": 10}, military:{"Azerbaijan": 55, "Russia": 25, "Turkey": 20}, economy:{"Russia": 55, "EU": 20, "Iran": 15, "USA": 10}, diplomacy:{"Russia": 40, "Azerbaijan": 30, "USA": 20, "Turkey": 10} } },
  azerbaijan: { name:"Azerbaijan", country:"Azerbaijan", capital:[40.41, 49.87], view:{lat:40.5,lng:48,altitude:1.2}, flag:'az', highlight:false, question:'Who is pressuring Azerbaijan?', values:{ total:{"Russia": 30, "Turkey": 30, "Iran": 20, "USA": 20}, military:{"Russia": 35, "Turkey": 35, "Iran": 20, "Israel": 10}, economy:{"Turkey": 35, "EU": 30, "Russia": 20, "China": 15}, diplomacy:{"Turkey": 35, "Russia": 30, "USA": 20, "Iran": 15} } },
  serbia: { name:"Serbia", country:"Serbia", capital:[44.82, 20.46], view:{lat:44,lng:21,altitude:1.15}, flag:'rs', highlight:false, question:'Who is pressuring Serbia?', values:{ total:{"EU": 40, "Russia": 25, "Kosovo": 20, "USA": 15}, military:{"Russia": 40, "Kosovo": 30, "USA": 20, "China": 10}, economy:{"EU": 55, "China": 20, "Russia": 15, "USA": 10}, diplomacy:{"EU": 45, "Russia": 25, "Kosovo": 20, "USA": 10} } },
  kosovo: { name:"Kosovo", country:"Kosovo", capital:[42.66, 21.17], view:{lat:42.6,lng:21,altitude:1.05}, flag:'xk', highlight:false, question:'Who is pressuring Kosovo?', values:{ total:{"Serbia": 65, "EU": 20, "USA": 15}, military:{"Serbia": 70, "NATO": 30}, economy:{"EU": 55, "Serbia": 30, "USA": 15}, diplomacy:{"Serbia": 50, "EU": 30, "USA": 20} } },
  bosnia: { name:"Bosnia and Herzegovina", country:"Bosnia and Herz.", capital:[43.86, 18.41], view:{lat:44,lng:18,altitude:1.1}, flag:'ba', highlight:false, question:'Who is pressuring Bosnia and Herzegovina?', values:{ total:{"Serbia": 35, "Croatia": 25, "EU": 25, "Russia": 15}, military:{"Serbia": 45, "Croatia": 30, "NATO": 25}, economy:{"EU": 50, "Croatia": 25, "Serbia": 15, "Turkey": 10}, diplomacy:{"EU": 40, "Serbia": 30, "Croatia": 20, "Russia": 10} } },
  croatia: { name:"Croatia", country:"Croatia", capital:[45.81, 15.98], view:{lat:45.3,lng:16.5,altitude:1.15}, flag:'hr', highlight:false, question:'Who is pressuring Croatia?', values:{ total:{"EU": 45, "Serbia": 20, "Hungary": 15, "USA": 10, "Bosnia": 10}, military:{"NATO": 45, "USA": 25, "Serbia": 20, "Hungary": 10}, economy:{"EU": 70, "Hungary": 15, "USA": 15}, diplomacy:{"EU": 55, "Serbia": 25, "Bosnia": 10, "Hungary": 10} } },
  hungary: { name:"Hungary", country:"Hungary", capital:[47.5, 19.04], view:{lat:47.2,lng:19.5,altitude:1.15}, flag:'hu', highlight:false, question:'Who is pressuring Hungary?', values:{ total:{"EU": 45, "Russia": 25, "USA": 15, "Ukraine": 15}, military:{"Russia": 40, "NATO": 35, "Ukraine": 25}, economy:{"EU": 55, "Russia": 25, "China": 10, "USA": 10}, diplomacy:{"EU": 50, "Russia": 30, "USA": 20} } },
  poland: { name:"Poland", country:"Poland", capital:[52.23, 21.01], view:{lat:52,lng:19.5,altitude:1.3}, flag:'pl', highlight:false, question:'Who is pressuring Poland?', values:{ total:{"Russia": 50, "EU": 25, "USA": 15, "Belarus": 10}, military:{"Russia": 70, "Belarus": 20, "USA": 10}, economy:{"EU": 70, "USA": 15, "Ukraine": 15}, diplomacy:{"EU": 45, "Russia": 30, "USA": 25} } },
  finland: { name:"Finland", country:"Finland", capital:[60.17, 24.94], view:{lat:64,lng:26,altitude:1.35}, flag:'fi', highlight:false, question:'Who is pressuring Finland?', values:{ total:{"Russia": 60, "EU": 20, "USA": 10, "Sweden": 10}, military:{"Russia": 85, "NATO": 15}, economy:{"EU": 60, "USA": 15, "Russia": 15, "Sweden": 10}, diplomacy:{"Russia": 45, "EU": 35, "NATO": 20} } },
  estonia: { name:"Estonia", country:"Estonia", capital:[59.44, 24.75], view:{lat:58.8,lng:25,altitude:1.1}, flag:'ee', highlight:false, question:'Who is pressuring Estonia?', values:{ total:{"Russia": 65, "EU": 20, "USA": 15}, military:{"Russia": 85, "NATO": 15}, economy:{"EU": 65, "Finland": 15, "Russia": 10, "USA": 10}, diplomacy:{"Russia": 50, "EU": 30, "NATO": 20} } },
  latvia: { name:"Latvia", country:"Latvia", capital:[56.95, 24.11], view:{lat:56.9,lng:25,altitude:1.1}, flag:'lv', highlight:false, question:'Who is pressuring Latvia?', values:{ total:{"Russia": 60, "EU": 20, "Belarus": 10, "USA": 10}, military:{"Russia": 80, "Belarus": 10, "NATO": 10}, economy:{"EU": 65, "Russia": 15, "USA": 10, "Lithuania": 10}, diplomacy:{"Russia": 50, "EU": 30, "NATO": 20} } },
  lithuania: { name:"Lithuania", country:"Lithuania", capital:[54.69, 25.28], view:{lat:56,lng:24,altitude:1.1}, flag:'lt', highlight:false, question:'Who is pressuring Lithuania?', values:{ total:{"Russia": 55, "Belarus": 25, "EU": 20}, military:{"Russia": 70, "Belarus": 20, "NATO": 10}, economy:{"EU": 65, "Poland": 15, "Russia": 10, "USA": 10}, diplomacy:{"Russia": 45, "EU": 35, "Belarus": 20} } },
  philippines: { name:"Philippines", country:"Philippines", capital:[14.6, 120.98], view:{lat:13,lng:122,altitude:1.35}, flag:'ph', highlight:false, question:'Who is pressuring Philippines?', values:{ total:{"China": 65, "USA": 25, "Japan": 10}, military:{"China": 75, "USA": 20, "Japan": 5}, economy:{"China": 40, "USA": 30, "Japan": 20, "EU": 10}, diplomacy:{"China": 55, "USA": 30, "Japan": 15} } },
  japan: { name:"Japan", country:"Japan", capital:[35.68, 139.69], view:{lat:37,lng:138,altitude:1.4}, flag:'jp', highlight:false, question:'Who is pressuring Japan?', values:{ total:{"China": 45, "USA": 35, "NorthKorea": 10, "Russia": 10}, military:{"China": 50, "NorthKorea": 25, "USA": 15, "Russia": 10}, economy:{"China": 40, "USA": 35, "EU": 15, "SouthKorea": 10}, diplomacy:{"USA": 40, "China": 40, "SouthKorea": 10, "Russia": 10} } },
  mexico: { name:"Mexico", country:"Mexico", capital:[19.43, -99.13], view:{lat:23.5,lng:-102,altitude:1.45}, flag:'mx', highlight:false, question:'Who is pressuring Mexico?', values:{ total:{"USA": 75, "China": 15, "EU": 10}, military:{"USA": 90, "China": 10}, economy:{"USA": 75, "China": 15, "EU": 10}, diplomacy:{"USA": 70, "China": 15, "EU": 15} } },
  panama: { name:"Panama", country:"Panama", capital:[8.98, -79.52], view:{lat:8.5,lng:-80,altitude:1.1}, flag:'pa', highlight:false, question:'Who is pressuring Panama?', values:{ total:{"USA": 65, "China": 25, "EU": 10}, military:{"USA": 90, "China": 10}, economy:{"USA": 55, "China": 35, "EU": 10}, diplomacy:{"USA": 65, "China": 25, "Colombia": 10} } },
  canada: { name:"Canada", country:"Canada", capital:[45.42, -75.7], view:{lat:56,lng:-106,altitude:1.7}, flag:'ca', highlight:false, question:'Who is pressuring Canada?', values:{ total:{"USA": 70, "China": 15, "EU": 15}, military:{"USA": 75, "Russia": 15, "China": 10}, economy:{"USA": 75, "EU": 15, "China": 10}, diplomacy:{"USA": 65, "EU": 20, "China": 15} } },
  denmark: { name:"Denmark", country:"Denmark", capital:[55.68, 12.57], view:{lat:56,lng:11,altitude:1.2}, flag:'dk', highlight:false, question:'Who is pressuring Denmark?', values:{ total:{"USA": 50, "EU": 30, "UK": 20}, military:{"USA": 55, "NATO": 30, "Russia": 15}, economy:{"EU": 70, "USA": 20, "UK": 10}, diplomacy:{"USA": 45, "EU": 40, "UK": 15} } },
  germany: { name:"Germany", country:"Germany", capital:[52.52, 13.4], view:{lat:51.2,lng:10.5,altitude:1.25}, flag:'de', highlight:false, question:'Who is pressuring Germany?', values:{ total:{"EU": 35, "USA": 35, "Russia": 20, "China": 10}, military:{"Russia": 50, "USA": 30, "NATO": 20}, economy:{"EU": 45, "China": 25, "USA": 20, "Russia": 10}, diplomacy:{"EU": 45, "USA": 30, "Russia": 15, "China": 10} } },
  france: { name:"France", country:"France", capital:[48.86, 2.35], view:{lat:46.7,lng:2.5,altitude:1.3}, flag:'fr', highlight:false, question:'Who is pressuring France?', values:{ total:{"EU": 40, "USA": 25, "Russia": 20, "China": 15}, military:{"Russia": 45, "USA": 25, "NATO": 15, "Mali": 15}, economy:{"EU": 50, "USA": 20, "China": 20, "UK": 10}, diplomacy:{"EU": 45, "USA": 25, "Russia": 20, "UK": 10} } },
  uk: { name:"United Kingdom", country:"United Kingdom", capital:[51.51, -0.13], view:{lat:54,lng:-2.5,altitude:1.3}, flag:'gb', highlight:false, question:'Who is pressuring United Kingdom?', values:{ total:{"USA": 40, "EU": 35, "Russia": 15, "China": 10}, military:{"Russia": 50, "USA": 30, "NATO": 20}, economy:{"EU": 45, "USA": 35, "China": 20}, diplomacy:{"USA": 45, "EU": 35, "Russia": 20} } },
  turkey: { name:"Turkey", country:"Turkey", capital:[39.93, 32.86], view:{lat:39,lng:35.5,altitude:1.35}, flag:'tr', highlight:false, question:'Who is pressuring Turkey?', values:{ total:{"USA": 30, "Russia": 25, "EU": 25, "Syria": 10, "Greece": 10}, military:{"Russia": 35, "USA": 25, "Syria": 20, "Greece": 20}, economy:{"EU": 40, "Russia": 25, "China": 20, "USA": 15}, diplomacy:{"Russia": 35, "USA": 30, "EU": 25, "Syria": 10} } },
  syria: { name:"Syria", country:"Syria", capital:[33.51, 36.29], view:{lat:35,lng:38,altitude:1.25}, flag:'sy', highlight:false, question:'Who is pressuring Syria?', values:{ total:{"Israel": 40, "Turkey": 30, "USA": 20, "Russia": 10}, military:{"Israel": 55, "Turkey": 30, "USA": 15}, economy:{"Turkey": 40, "USA": 20, "EU": 20, "Russia": 10, "Iran": 10}, diplomacy:{"Turkey": 35, "Israel": 25, "USA": 25, "Russia": 15} } },
  lebanon: { name:"Lebanon", country:"Lebanon", capital:[33.89, 35.5], view:{lat:33.9,lng:35.9,altitude:1.05}, flag:'lb', highlight:false, question:'Who is pressuring Lebanon?', values:{ total:{"Israel": 65, "Iran": 20, "USA": 15}, military:{"Israel": 80, "Iran": 20}, economy:{"EU": 30, "USA": 30, "Iran": 20, "Syria": 20}, diplomacy:{"Israel": 45, "USA": 30, "Iran": 25} } },
  yemen: { name:"Yemen", country:"Yemen", capital:[15.37, 44.19], view:{lat:15.5,lng:47.5,altitude:1.3}, flag:'ye', highlight:false, question:'Who is pressuring Yemen?', values:{ total:{"Saudi": 45, "Iran": 30, "USA": 15, "UAE": 10}, military:{"Saudi": 50, "Iran": 30, "USA": 20}, economy:{"Saudi": 45, "UAE": 25, "Iran": 15, "USA": 15}, diplomacy:{"Saudi": 45, "Iran": 30, "USA": 25} } },
  somalia: { name:"Somalia", country:"Somalia", capital:[2.05, 45.32], view:{lat:5.2,lng:46.2,altitude:1.35}, flag:'so', highlight:false, question:'Who is pressuring Somalia?', values:{ total:{"Ethiopia": 35, "Kenya": 20, "UAE": 20, "USA": 15, "Turkey": 10}, military:{"Ethiopia": 40, "Kenya": 25, "USA": 20, "UAE": 15}, economy:{"UAE": 35, "Kenya": 25, "Turkey": 20, "USA": 20}, diplomacy:{"Ethiopia": 35, "UAE": 25, "USA": 20, "Kenya": 20} } },
  mali: { name:"Mali", country:"Mali", capital:[12.64, -8.0], view:{lat:17.6,lng:-2,altitude:1.4}, flag:'ml', highlight:false, question:'Who is pressuring Mali?', values:{ total:{"Russia": 40, "France": 25, "Algeria": 20, "BurkinaFaso": 15}, military:{"Russia": 55, "France": 20, "Algeria": 15, "Niger": 10}, economy:{"Russia": 35, "China": 25, "Algeria": 20, "EU": 20}, diplomacy:{"Russia": 45, "Algeria": 25, "France": 15, "EU": 15} } },
  niger: { name:"Niger", country:"Niger", capital:[13.51, 2.11], view:{lat:17.6,lng:9,altitude:1.4}, flag:'ne', highlight:false, question:'Who is pressuring Niger?', values:{ total:{"Russia": 35, "Nigeria": 25, "France": 20, "Mali": 10, "BurkinaFaso": 10}, military:{"Russia": 45, "Nigeria": 30, "France": 15, "Mali": 10}, economy:{"Russia": 30, "Nigeria": 25, "China": 25, "EU": 20}, diplomacy:{"Russia": 40, "Nigeria": 25, "France": 20, "EU": 15} } },
  burkinafaso: { name:"Burkina Faso", country:"Burkina Faso", capital:[12.37, -1.52], view:{lat:12.3,lng:-1.7,altitude:1.2}, flag:'bf', highlight:false, question:'Who is pressuring Burkina Faso?', values:{ total:{"Russia": 45, "France": 20, "Mali": 20, "Niger": 15}, military:{"Russia": 55, "Mali": 20, "Niger": 15, "France": 10}, economy:{"Russia": 35, "China": 25, "EU": 25, "Mali": 15}, diplomacy:{"Russia": 50, "France": 20, "Mali": 15, "EU": 15} } },
  drcongo: { name:"DR Congo", country:"Dem. Rep. Congo", capital:[-4.32, 15.31], view:{lat:-2.9,lng:23.3,altitude:1.5}, flag:'cd', highlight:false, question:'Who is pressuring DR Congo?', values:{ total:{"Rwanda": 55, "Uganda": 20, "USA": 15, "China": 10}, military:{"Rwanda": 65, "Uganda": 25, "Burundi": 10}, economy:{"China": 40, "Rwanda": 25, "USA": 20, "EU": 15}, diplomacy:{"Rwanda": 45, "USA": 25, "Uganda": 15, "EU": 15} } },
  ethiopia: { name:"Ethiopia", country:"Ethiopia", capital:[9.03, 38.74], view:{lat:9.1,lng:40.5,altitude:1.4}, flag:'et', highlight:false, question:'Who is pressuring Ethiopia?', values:{ total:{"Eritrea": 35, "Sudan": 25, "Somalia": 15, "USA": 15, "UAE": 10}, military:{"Eritrea": 45, "Sudan": 30, "Somalia": 15, "Egypt": 10}, economy:{"China": 35, "UAE": 25, "USA": 20, "EU": 20}, diplomacy:{"Eritrea": 30, "Sudan": 25, "USA": 25, "UAE": 20} } },
  afghanistan: { name:"Afghanistan", country:"Afghanistan", capital:[34.53, 69.17], view:{lat:33.9,lng:67.7,altitude:1.35}, flag:'af', highlight:false, question:'Who is pressuring Afghanistan?', values:{ total:{"Pakistan": 55, "Iran": 20, "China": 15, "USA": 10}, military:{"Pakistan": 75, "Iran": 15, "China": 10}, economy:{"Pakistan": 40, "China": 25, "Iran": 20, "USA": 15}, diplomacy:{"Pakistan": 45, "China": 20, "Iran": 20, "USA": 15} } },
  northkorea: { name:"North Korea", country:"North Korea", capital:[39.03, 125.75], view:{lat:40.3,lng:127,altitude:1.2}, flag:'kp', highlight:false, question:'Who is pressuring North Korea?', values:{ total:{"USA": 45, "SouthKorea": 30, "China": 15, "Russia": 10}, military:{"USA": 55, "SouthKorea": 35, "Russia": 10}, economy:{"China": 70, "Russia": 20, "SouthKorea": 10}, diplomacy:{"USA": 40, "China": 30, "SouthKorea": 20, "Russia": 10} } },
  russia: { name:"Russia", country:"Russia", capital:[55.76, 37.62], view:{lat:60,lng:90,altitude:1.85}, flag:'ru', highlight:false, question:'Who is pressuring Russia?', values:{ total:{"USA": 35, "EU": 30, "Ukraine": 20, "China": 15}, military:{"Ukraine": 55, "USA": 25, "NATO": 20}, economy:{"EU": 40, "China": 35, "USA": 15, "India": 10}, diplomacy:{"USA": 40, "EU": 30, "China": 20, "Ukraine": 10} } },
  china: { name:"China", country:"China", capital:[39.9, 116.4], view:{lat:35,lng:105,altitude:1.65}, flag:'cn', highlight:false, question:'Who is pressuring China?', values:{ total:{"USA": 55, "Taiwan": 15, "EU": 15, "India": 10, "Japan": 5}, military:{"USA": 60, "Taiwan": 20, "Japan": 10, "India": 10}, economy:{"USA": 45, "EU": 25, "Japan": 15, "SouthKorea": 15}, diplomacy:{"USA": 55, "EU": 20, "Taiwan": 15, "Japan": 10} } },
  usa: { name:"United States", country:"United States of America", capital:[38.9, -77.04], view:{lat:39.8,lng:-98.6,altitude:1.65}, flag:'us', highlight:false, question:'Who is pressuring United States?', values:{ total:{"China": 35, "Russia": 20, "EU": 20, "Mexico": 10, "Canada": 10, "Israel": 5}, military:{"Russia": 35, "China": 35, "Iran": 15, "NorthKorea": 15}, economy:{"China": 40, "EU": 30, "Mexico": 15, "Canada": 15}, diplomacy:{"China": 35, "Russia": 25, "EU": 25, "Israel": 15} } },
};

const EU_COUNTRIES = new Set(['Austria','Belgium','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Netherlands','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden']);
const NATO_COUNTRIES = new Set(['Albania','Belgium','Bulgaria','Canada','Croatia','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Iceland','Italy','Latvia','Lithuania','Luxembourg','Montenegro','Netherlands','North Macedonia','Norway','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden','Turkey','United Kingdom','United States of America']);

const $ = id => document.getElementById(id);
let globe, countries = [], focusId = 'greenland', customFocus = null, tabId = 'total';
let altitude = 1.55, idleTimer = null, currentArcs = [], zoomTimer = null;
let waveSeeds = [], wavePaths = [], waveAnimStarted = false, lastWaveAt = 0;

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
  if(main && main.country && main.country === name) return '#ffd700';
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
  /* Gold focus / main-pressurer borders are polygon stroke colors.
     The paths layer is reserved for directional wavefronts. */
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
/* Directional pressure waves (Bo, 28 Dec 2026): no epicenter rings and
   no travelling balls/dots. Each wave is a short curved wavefront segment
   perpendicular to the pressure direction, bowed toward the focus capital.
   Fronts are static; only opacity gently pulses. Stronger
   percentage = wider, more frequent wavefronts; main pressurer widest. */
function destLatLng(lat,lng,bearingDeg,distDeg){
  const rad=Math.PI/180, d=distDeg*rad, br=bearingDeg*rad;
  const p1=lat*rad, l1=lng*rad;
  const p2=Math.asin(Math.sin(p1)*Math.cos(d)+Math.cos(p1)*Math.sin(d)*Math.cos(br));
  const l2=l1+Math.atan2(Math.sin(br)*Math.sin(d)*Math.cos(p1),Math.cos(d)-Math.sin(p1)*Math.sin(p2));
  return {lat:p2/rad,lng:((l2/rad+540)%360)-180};
}
function bearingDeg(aLat,aLng,bLat,bLng){
  const rad=Math.PI/180, p1=aLat*rad, p2=bLat*rad, dl=(bLng-aLng)*rad;
  const y=Math.sin(dl)*Math.cos(p2);
  const x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);
  return Math.atan2(y,x)/rad;
}
function wavefrontPath(seed,t,alphaScale,widthScale){
  const center=slerpLatLng(seed.startLat,seed.startLng,seed.endLat,seed.endLng,t);
  const dir=bearingDeg(center.lat,center.lng,seed.endLat,seed.endLng);
  const fade=Math.sin(Math.PI*Math.min(1,Math.max(0.03,t)));
  const zoomScale=Math.max(0.42,Math.min(1,altitude/1.35));
  const halfWidth=seed.width*widthScale*zoomScale*(0.55+0.45*fade);
  const bow=halfWidth*0.38;
  const coords=[];
  for(let i=0;i<=10;i++){
    const u=i/10, side=(u*2-1)*halfWidth;
    let pt=destLatLng(center.lat,center.lng,dir+(side>=0?90:-90),Math.abs(side));
    /* bow the front toward the target: centre ahead, edges trailing */
    pt=destLatLng(pt.lat,pt.lng,dir,bow*(1-Math.pow(u*2-1,2)));
    coords.push([pt.lat,pt.lng]);
  }
  return {
    coords,
    alt:0.03+seed.altitude*Math.sin(Math.PI*t),
    stroke:seed.stroke*zoomScale,
    color:hexToRgba(seed.wave,(seed.main?0.95:0.75)*alphaScale*(0.18+0.82*fade))
  };
}
function epicenterArc(seed,radiusDeg,alpha){
  /* Arc of a circle centred on the pressuring capital, spanning only
     toward the pressured country -- an epicenter, not a full circle. */
  const dir=bearingDeg(seed.startLat,seed.startLng,seed.endLat,seed.endLng);
  const span=seed.main?72:60;
  const zoomScale=Math.max(0.42,Math.min(1,altitude/1.35));
  const coords=[];
  for(let i=0;i<=14;i++){
    const off=-span/2+span*(i/14);
    const pt=destLatLng(seed.startLat,seed.startLng,dir+off,radiusDeg*zoomScale);
    coords.push([pt.lat,pt.lng]);
  }
  return {coords,alt:0.028,stroke:seed.stroke*zoomScale,
    color:hexToRgba(seed.wave,alpha)};
}
function updateWaves(now){
  if(!globe) return;
  if(now-lastWaveAt<50) return;
  lastWaveAt=now;
  if(globe.pointsData) globe.pointsData([]); /* no balls/dots */
  if(globe.ringsData) globe.ringsData([]); /* no full epicenter circles */
  /* Static epicenter at the pressuring capital (Bo): wavefront arcs
     spread only in the direction of the pressured country, wider and
     stronger with percentage, opacity gently pulsing. No travelling. */
  wavePaths=[];
  for(const seed of waveSeeds){
    const dist=Math.acos(Math.max(-1,Math.min(1,
      Math.sin(seed.startLat*Math.PI/180)*Math.sin(seed.endLat*Math.PI/180)+
      Math.cos(seed.startLat*Math.PI/180)*Math.cos(seed.endLat*Math.PI/180)*
      Math.cos((seed.endLng-seed.startLng)*Math.PI/180))))*180/Math.PI;
    const maxR=Math.min(dist*0.72, 3.2+Math.sqrt(seed.pct)*1.45)*(seed.main?1.15:1);
    const fracs=seed.main?[0.28,0.52,0.76,1]:[0.36,0.68,1];
    fracs.forEach((f,i)=>{
      const pulse=0.74+0.26*Math.sin(now/900+seed.phase*6+i*0.9);
      const alpha=(seed.main?0.92:0.72)*pulse*(1.05-f*0.55);
      wavePaths.push(epicenterArc(seed,maxR*f,alpha));
    });
  }
  globe.pathsData(wavePaths)
    .pathPoints(d=>d.coords)
    .pathPointLat(p=>p[0]).pathPointLng(p=>p[1]).pathPointAlt(d=>d.alt)
    .pathColor(d=>d.color)
    .pathStroke(d=>d.stroke)
    .pathDashLength(1).pathDashGap(0)
    .pathTransitionDuration(0);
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
      pct, main:isMain,
      count:isMain ? 5 : (pct >= 20 ? 3 : 2),
      speed:(isMain ? 0.30 : 0.18) + pct/520,
      width:Math.min(3.6, 1.15 + Math.sqrt(pct)*0.30) * (isMain ? 1.25 : 1),
      stroke:Math.min(1.15, 0.42 + Math.sqrt(pct)*0.075) * (isMain ? 1.2 : 1),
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
    .filter(([,sc]) => sc.highlight && (!q || sc.name.toLowerCase().includes(q)))
    .map(([id,sc]) => `<button class="menuItem" data-menu-focus="${id}"><img src="https://flagcdn.com/w40/${sc.flag}.png" alt="">${sc.name}<small>★ highlight</small></button>`).join('');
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
