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
  Australia: { name:"Australia", capital:[-35.28, 149.13], flag:'https://flagcdn.com/w80/au.png', colors:["#012169", "#ffffff", "#e4002b"], wave:"#012169", country:"Australia" },
  NewZealand: { name:"New Zealand", capital:[-41.29, 174.78], flag:'https://flagcdn.com/w80/nz.png', colors:["#012169", "#ffffff", "#cc142b"], wave:"#012169", country:"New Zealand" },
  Indonesia: { name:"Indonesia", capital:[-6.21, 106.85], flag:'https://flagcdn.com/w80/id.png', colors:["#e70011", "#ffffff", "#e70011"], wave:"#e70011", country:"Indonesia" },
  Malaysia: { name:"Malaysia", capital:[3.14, 101.69], flag:'https://flagcdn.com/w80/my.png', colors:["#cc0001", "#ffffff", "#010066"], wave:"#cc0001", country:"Malaysia" },
  Vietnam: { name:"Vietnam", capital:[21.03, 105.85], flag:'https://flagcdn.com/w80/vn.png', colors:["#da251d", "#ffff00", "#da251d"], wave:"#da251d", country:"Vietnam" },
  Cambodia: { name:"Cambodia", capital:[11.54, 104.92], flag:'https://flagcdn.com/w80/kh.png', colors:["#032ea1", "#e00025", "#032ea1"], wave:"#032ea1", country:"Cambodia" },
  Laos: { name:"Laos", capital:[17.97, 102.6], flag:'https://flagcdn.com/w80/la.png', colors:["#ce1126", "#002868", "#ffffff"], wave:"#ce1126", country:"Laos" },
  Bangladesh: { name:"Bangladesh", capital:[23.81, 90.41], flag:'https://flagcdn.com/w80/bd.png', colors:["#006a4e", "#f42a41", "#006a4e"], wave:"#006a4e", country:"Bangladesh" },
  Nepal: { name:"Nepal", capital:[27.71, 85.32], flag:'https://flagcdn.com/w80/np.png', colors:["#dc143c", "#ffffff", "#003893"], wave:"#dc143c", country:"Nepal" },
  SriLanka: { name:"Sri Lanka", capital:[6.89, 79.92], flag:'https://flagcdn.com/w80/lk.png', colors:["#8d153a", "#eb7400", "#00534e"], wave:"#8d153a", country:"Sri Lanka" },
  Kazakhstan: { name:"Kazakhstan", capital:[51.13, 71.43], flag:'https://flagcdn.com/w80/kz.png', colors:["#00afca", "#fec50c", "#00afca"], wave:"#00afca", country:"Kazakhstan" },
  Uzbekistan: { name:"Uzbekistan", capital:[41.31, 69.24], flag:'https://flagcdn.com/w80/uz.png', colors:["#0099b5", "#ffffff", "#1eb53a"], wave:"#0099b5", country:"Uzbekistan" },
  Turkmenistan: { name:"Turkmenistan", capital:[37.95, 58.38], flag:'https://flagcdn.com/w80/tm.png', colors:["#00843d", "#ffffff", "#d22630"], wave:"#00843d", country:"Turkmenistan" },
  Kyrgyzstan: { name:"Kyrgyzstan", capital:[42.87, 74.59], flag:'https://flagcdn.com/w80/kg.png', colors:["#e8112d", "#ffef00", "#e8112d"], wave:"#e8112d", country:"Kyrgyzstan" },
  Tajikistan: { name:"Tajikistan", capital:[38.56, 68.79], flag:'https://flagcdn.com/w80/tj.png', colors:["#cc0000", "#ffffff", "#006600"], wave:"#cc0000", country:"Tajikistan" },
  Mongolia: { name:"Mongolia", capital:[47.92, 106.92], flag:'https://flagcdn.com/w80/mn.png', colors:["#c4272f", "#0066b3", "#f9cf02"], wave:"#c4272f", country:"Mongolia" },
  Spain: { name:"Spain", capital:[40.42, -3.7], flag:'https://flagcdn.com/w80/es.png', colors:["#aa151b", "#f1bf00", "#aa151b"], wave:"#aa151b", country:"Spain" },
  Italy: { name:"Italy", capital:[41.9, 12.5], flag:'https://flagcdn.com/w80/it.png', colors:["#009246", "#ffffff", "#ce2b37"], wave:"#009246", country:"Italy" },
  Netherlands: { name:"Netherlands", capital:[52.37, 4.9], flag:'https://flagcdn.com/w80/nl.png', colors:["#ae1c28", "#ffffff", "#21468b"], wave:"#ae1c28", country:"Netherlands" },
  Norway: { name:"Norway", capital:[59.91, 10.75], flag:'https://flagcdn.com/w80/no.png', colors:["#ba0c2f", "#ffffff", "#00205b"], wave:"#ba0c2f", country:"Norway" },
  Iceland: { name:"Iceland", capital:[64.15, -21.94], flag:'https://flagcdn.com/w80/is.png', colors:["#02529c", "#ffffff", "#dc1e35"], wave:"#02529c", country:"Iceland" },
  Ireland: { name:"Ireland", capital:[53.35, -6.26], flag:'https://flagcdn.com/w80/ie.png', colors:["#169b62", "#ffffff", "#ff883e"], wave:"#169b62", country:"Ireland" },
  Portugal: { name:"Portugal", capital:[38.72, -9.14], flag:'https://flagcdn.com/w80/pt.png', colors:["#046a38", "#da291c", "#ffe900"], wave:"#046a38", country:"Portugal" },
  Austria: { name:"Austria", capital:[48.21, 16.37], flag:'https://flagcdn.com/w80/at.png', colors:["#ed2939", "#ffffff", "#ed2939"], wave:"#ed2939", country:"Austria" },
  Belgium: { name:"Belgium", capital:[50.85, 4.35], flag:'https://flagcdn.com/w80/be.png', colors:["#000000", "#fdda24", "#ef3340"], wave:"#000000", country:"Belgium" },
  Czechia: { name:"Czechia", capital:[50.08, 14.44], flag:'https://flagcdn.com/w80/cz.png', colors:["#ffffff", "#d7141a", "#11457e"], wave:"#d7141a", country:"Czechia" },
  Slovakia: { name:"Slovakia", capital:[48.15, 17.11], flag:'https://flagcdn.com/w80/sk.png', colors:["#ffffff", "#0b4ea2", "#ee1c25"], wave:"#0b4ea2", country:"Slovakia" },
  Slovenia: { name:"Slovenia", capital:[46.05, 14.51], flag:'https://flagcdn.com/w80/si.png', colors:["#ffffff", "#005da4", "#ed1c24"], wave:"#005da4", country:"Slovenia" },
  Bulgaria: { name:"Bulgaria", capital:[42.7, 23.32], flag:'https://flagcdn.com/w80/bg.png', colors:["#ffffff", "#00966e", "#d62612"], wave:"#00966e", country:"Bulgaria" },
  Albania: { name:"Albania", capital:[41.33, 19.82], flag:'https://flagcdn.com/w80/al.png', colors:["#e41e20", "#000000", "#e41e20"], wave:"#e41e20", country:"Albania" },
  Macedonia: { name:"North Macedonia", capital:[41.99, 21.43], flag:'https://flagcdn.com/w80/mk.png', colors:["#d20000", "#ffe600", "#d20000"], wave:"#d20000", country:"Macedonia" },
  Montenegro: { name:"Montenegro", capital:[42.44, 19.26], flag:'https://flagcdn.com/w80/me.png', colors:["#c40308", "#d3ae3b", "#c40308"], wave:"#c40308", country:"Montenegro" },
  Cyprus: { name:"Cyprus", capital:[35.19, 33.38], flag:'https://flagcdn.com/w80/cy.png', colors:["#ffffff", "#d57800", "#ffffff"], wave:"#d57800", country:"Cyprus" },
  Libya: { name:"Libya", capital:[32.9, 13.19], flag:'https://flagcdn.com/w80/ly.png', colors:["#e70013", "#000000", "#239e46"], wave:"#e70013", country:"Libya" },
  Morocco: { name:"Morocco", capital:[34.02, -6.84], flag:'https://flagcdn.com/w80/ma.png', colors:["#c1272d", "#006233", "#c1272d"], wave:"#c1272d", country:"Morocco" },
  Tunisia: { name:"Tunisia", capital:[36.81, 10.18], flag:'https://flagcdn.com/w80/tn.png', colors:["#e70013", "#ffffff", "#e70013"], wave:"#e70013", country:"Tunisia" },
  Senegal: { name:"Senegal", capital:[14.72, -17.47], flag:'https://flagcdn.com/w80/sn.png', colors:["#00853f", "#fdef42", "#e31b23"], wave:"#00853f", country:"Senegal" },
  Ghana: { name:"Ghana", capital:[5.6, -0.19], flag:'https://flagcdn.com/w80/gh.png', colors:["#ce1126", "#fcd116", "#006b3f"], wave:"#ce1126", country:"Ghana" },
  Cameroon: { name:"Cameroon", capital:[3.85, 11.5], flag:'https://flagcdn.com/w80/cm.png', colors:["#007a5e", "#ce1126", "#fcd116"], wave:"#007a5e", country:"Cameroon" },
  Angola: { name:"Angola", capital:[-8.84, 13.23], flag:'https://flagcdn.com/w80/ao.png', colors:["#cc092f", "#000000", "#f7d116"], wave:"#cc092f", country:"Angola" },
  Zambia: { name:"Zambia", capital:[-15.42, 28.28], flag:'https://flagcdn.com/w80/zm.png', colors:["#198a00", "#de2010", "#ef7d00"], wave:"#198a00", country:"Zambia" },
  Zimbabwe: { name:"Zimbabwe", capital:[-17.83, 31.05], flag:'https://flagcdn.com/w80/zw.png', colors:["#319208", "#ffd200", "#de2010"], wave:"#319208", country:"Zimbabwe" },
  SouthAfrica: { name:"South Africa", capital:[-25.75, 28.19], flag:'https://flagcdn.com/w80/za.png', colors:["#007749", "#ffb612", "#de3831"], wave:"#007749", country:"South Africa" },
  Tanzania: { name:"Tanzania", capital:[-6.16, 35.75], flag:'https://flagcdn.com/w80/tz.png', colors:["#1eb53a", "#00a3dd", "#fcd116"], wave:"#1eb53a", country:"Tanzania" },
  SouthSudan: { name:"South Sudan", capital:[4.86, 31.57], flag:'https://flagcdn.com/w80/ss.png', colors:["#000000", "#da121a", "#078930"], wave:"#000000", country:"S. Sudan" },
  Djibouti: { name:"Djibouti", capital:[11.59, 43.15], flag:'https://flagcdn.com/w80/dj.png', colors:["#6ab2e7", "#12ad2b", "#d7141a"], wave:"#6ab2e7", country:"Djibouti" },
  Jordan: { name:"Jordan", capital:[31.95, 35.93], flag:'https://flagcdn.com/w80/jo.png', colors:["#000000", "#ffffff", "#007a3d"], wave:"#000000", country:"Jordan" },
  Iraq: { name:"Iraq", capital:[33.31, 44.36], flag:'https://flagcdn.com/w80/iq.png', colors:["#ce1126", "#ffffff", "#000000"], wave:"#ce1126", country:"Iraq" },
  Qatar: { name:"Qatar", capital:[25.29, 51.53], flag:'https://flagcdn.com/w80/qa.png', colors:["#ffffff", "#8a1538", "#8a1538"], wave:"#8a1538", country:"Qatar" },
  Kuwait: { name:"Kuwait", capital:[29.38, 47.99], flag:'https://flagcdn.com/w80/kw.png', colors:["#007a3d", "#ffffff", "#ce1126"], wave:"#007a3d", country:"Kuwait" },
  Oman: { name:"Oman", capital:[23.61, 58.59], flag:'https://flagcdn.com/w80/om.png', colors:["#ef3340", "#ffffff", "#009639"], wave:"#ef3340", country:"Oman" },
  Brazil: { name:"Brazil", capital:[-15.79, -47.88], flag:'https://flagcdn.com/w80/br.png', colors:["#009739", "#fedD00", "#012169"], wave:"#009739", country:"Brazil" },
  Argentina: { name:"Argentina", capital:[-34.6, -58.38], flag:'https://flagcdn.com/w80/ar.png', colors:["#74acdf", "#ffffff", "#f6b40e"], wave:"#74acdf", country:"Argentina" },
  Chile: { name:"Chile", capital:[-33.45, -70.67], flag:'https://flagcdn.com/w80/cl.png', colors:["#0039a6", "#ffffff", "#d52b1e"], wave:"#0039a6", country:"Chile" },
  Peru: { name:"Peru", capital:[-12.05, -77.04], flag:'https://flagcdn.com/w80/pe.png', colors:["#d91023", "#ffffff", "#d91023"], wave:"#d91023", country:"Peru" },
  Ecuador: { name:"Ecuador", capital:[-0.18, -78.47], flag:'https://flagcdn.com/w80/ec.png', colors:["#ffd100", "#0072ce", "#ef3340"], wave:"#ffd100", country:"Ecuador" },
  Bolivia: { name:"Bolivia", capital:[-16.5, -68.15], flag:'https://flagcdn.com/w80/bo.png', colors:["#d52b1e", "#f9e300", "#007934"], wave:"#d52b1e", country:"Bolivia" },
  Paraguay: { name:"Paraguay", capital:[-25.26, -57.58], flag:'https://flagcdn.com/w80/py.png', colors:["#d52b1e", "#ffffff", "#0038a8"], wave:"#d52b1e", country:"Paraguay" },
  Uruguay: { name:"Uruguay", capital:[-34.9, -56.16], flag:'https://flagcdn.com/w80/uy.png', colors:["#ffffff", "#0038a8", "#fcd116"], wave:"#0038a8", country:"Uruguay" },
  Guyana: { name:"Guyana", capital:[6.8, -58.16], flag:'https://flagcdn.com/w80/gy.png', colors:["#009e49", "#fcd116", "#ce1126"], wave:"#009e49", country:"Guyana" },
  Guatemala: { name:"Guatemala", capital:[14.63, -90.55], flag:'https://flagcdn.com/w80/gt.png', colors:["#4997d0", "#ffffff", "#4997d0"], wave:"#4997d0", country:"Guatemala" },
  Honduras: { name:"Honduras", capital:[14.08, -87.22], flag:'https://flagcdn.com/w80/hn.png', colors:["#00bce4", "#ffffff", "#00bce4"], wave:"#00bce4", country:"Honduras" },
  Nicaragua: { name:"Nicaragua", capital:[12.11, -86.24], flag:'https://flagcdn.com/w80/ni.png', colors:["#0067c6", "#ffffff", "#0067c6"], wave:"#0067c6", country:"Nicaragua" },
  CostaRica: { name:"Costa Rica", capital:[9.93, -84.09], flag:'https://flagcdn.com/w80/cr.png', colors:["#002b7f", "#ffffff", "#ce1126"], wave:"#002b7f", country:"Costa Rica" },
  Haiti: { name:"Haiti", capital:[18.54, -72.34], flag:'https://flagcdn.com/w80/ht.png', colors:["#00209f", "#d21034", "#ffffff"], wave:"#00209f", country:"Haiti" },
  DominicanRep: { name:"Dominican Republic", capital:[18.49, -69.93], flag:'https://flagcdn.com/w80/do.png', colors:["#002d62", "#ffffff", "#ce1126"], wave:"#002d62", country:"Dominican Rep." },
  Jamaica: { name:"Jamaica", capital:[17.99, -76.79], flag:'https://flagcdn.com/w80/jm.png', colors:["#009b3a", "#fed100", "#000000"], wave:"#009b3a", country:"Jamaica" },
  Mozambique: { name:"Mozambique", capital:[-25.97, 32.57], flag:'https://flagcdn.com/w80/mz.png', colors:["#009a44", "#000000", "#ef3340"], wave:"#009a44", country:"Mozambique" },
  Madagascar: { name:"Madagascar", capital:[-18.91, 47.54], flag:'https://flagcdn.com/w80/mg.png', colors:["#ffffff", "#fc3d32", "#007e3a"], wave:"#fc3d32", country:"Madagascar" },
  Congo: { name:"Congo", capital:[-4.26, 15.24], flag:'https://flagcdn.com/w80/cg.png', colors:["#009543", "#fbde4a", "#dc241f"], wave:"#009543", country:"Congo" },
  Gabon: { name:"Gabon", capital:[0.39, 9.45], flag:'https://flagcdn.com/w80/ga.png', colors:["#009e60", "#fcd116", "#3a75c4"], wave:"#009e60", country:"Gabon" },
  Guinea: { name:"Guinea", capital:[9.64, -13.58], flag:'https://flagcdn.com/w80/gn.png', colors:["#ce1126", "#fcd116", "#009460"], wave:"#ce1126", country:"Guinea" },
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
   Cuba: US attack, oil blockade and sanctions dominate; Russian oil and
   Chinese support are real but far smaller; Iran only condemned, omitted.
   All dataset countries covered 28 Dec 2026 from real current situations;
   neighbors are never listed by default — a friendly neighbor with negligible
   pressure is omitted, only real pressure/influence is shown. For peaceful
   small states the framing is influence (security guarantor, trade, former
   colonial/economic ties). */
const SCENARIOS = {
  greenland: {
    name:'Greenland', country:'Greenland', capital:[64.18,-51.72], view:{lat:58,lng:-38,altitude:1.55}, flag:'gl', highlight:true,
    question:'Status: Greenland',
    values:{
      total:     { USA:55, Denmark:30, 'EU/NATO':15 },
      military:  { USA:65, Denmark:20, NATO:15 },
      economy:   { Denmark:55, EU:25, USA:20 },
      diplomacy: { Denmark:45, USA:35, EU:20 }
    }
  },
  cuba: {
    name:'Cuba', country:'Cuba', capital:[23.11,-82.37], view:{lat:26,lng:-78,altitude:1.35}, flag:'cu', highlight:true,
    question:'Status: Cuba',
    values:{
      total:     { USA:82, Russia:8, China:7, EU:2, Mexico:1 },
      military:  { USA:94, Russia:4, China:2 },
      economy:   { USA:72, China:13, Russia:9, EU:4, Mexico:2 },
      diplomacy: { USA:58, China:20, Russia:16, EU:3, Mexico:3 }
    }
  },
  ukraine: { name:"Ukraine", country:"Ukraine", capital:[50.45, 30.52], view:{lat:49,lng:32,altitude:1.45}, flag:'ua', highlight:true, question:'Status: Ukraine', values:{ total:{"Russia": 78, "EU": 12, "USA": 10}, military:{"Russia": 88, "NorthKorea": 7, "Belarus": 5}, economy:{"Russia": 45, "EU": 35, "USA": 20}, diplomacy:{"Russia": 55, "USA": 25, "EU": 20} } },
  taiwan: { name:"Taiwan", country:"Taiwan", capital:[25.03, 121.56], view:{lat:24,lng:121,altitude:1.25}, flag:'tw', highlight:true, question:'Status: Taiwan', values:{ total:{"China": 72, "USA": 20, "Japan": 8}, military:{"China": 85, "USA": 15}, economy:{"China": 45, "USA": 35, "Japan": 10, "EU": 10}, diplomacy:{"China": 60, "USA": 30, "Japan": 10} } },
  iran: { name:"Iran", country:"Iran", capital:[35.69, 51.39], view:{lat:32,lng:53,altitude:1.45}, flag:'ir', highlight:true, question:'Status: Iran', values:{ total:{"USA": 60, "Israel": 32, "EU": 8}, military:{"Israel": 52, "USA": 48}, economy:{"USA": 70, "China": 18, "EU": 12}, diplomacy:{"USA": 55, "Israel": 25, "EU": 12, "Russia": 8} } },
  israel: { name:"Israel", country:"Israel", capital:[31.77, 35.21], view:{lat:31.5,lng:35,altitude:1.15}, flag:'il', highlight:true, question:'Status: Israel', values:{ total:{"Iran": 40, "USA": 32, "Palestine": 18, "Lebanon": 10}, military:{"Iran": 52, "Palestine": 28, "Lebanon": 20}, economy:{"USA": 60, "EU": 25, "China": 15}, diplomacy:{"USA": 50, "EU": 25, "Iran": 25} } },
  palestine: { name:"Palestine", country:"Palestine", capital:[31.9, 35.2], view:{lat:31.7,lng:35.1,altitude:1.05}, flag:'ps', highlight:true, question:'Status: Palestine', values:{ total:{"Israel": 85, "USA": 10, "Egypt": 5}, military:{"Israel": 95, "Egypt": 5}, economy:{"Israel": 70, "USA": 15, "EU": 15}, diplomacy:{"Israel": 60, "USA": 25, "Egypt": 15} } },
  venezuela: { name:"Venezuela", country:"Venezuela", capital:[10.48, -66.9], view:{lat:8,lng:-66,altitude:1.35}, flag:'ve', highlight:true, question:'Status: Venezuela', values:{ total:{"USA": 70, "China": 15, "Russia": 10, "Colombia": 5}, military:{"USA": 85, "Russia": 10, "China": 5}, economy:{"USA": 60, "China": 25, "Russia": 15}, diplomacy:{"USA": 55, "China": 20, "Russia": 15, "Colombia": 10} } },
  sudan: { name:"Sudan", country:"Sudan", capital:[15.5, 32.56], view:{lat:15,lng:30,altitude:1.45}, flag:'sd', highlight:true, question:'Status: Sudan', values:{ total:{"UAE": 35, "Ethiopia": 25, "Egypt": 20, "Russia": 10, "Chad": 10}, military:{"UAE": 40, "Ethiopia": 25, "Egypt": 20, "Russia": 15}, economy:{"UAE": 45, "Egypt": 25, "China": 20, "Russia": 10}, diplomacy:{"Egypt": 35, "UAE": 30, "Ethiopia": 20, "USA": 15} } },
  myanmar: { name:"Myanmar", country:"Myanmar", capital:[19.76, 96.17], view:{lat:21,lng:96,altitude:1.35}, flag:'mm', highlight:false, question:'Status: Myanmar', values:{ total:{"China": 45, "Thailand": 20, "India": 15, "USA": 10, "Russia": 10}, military:{"China": 40, "Russia": 25, "Thailand": 20, "India": 15}, economy:{"China": 60, "Thailand": 20, "India": 10, "EU": 10}, diplomacy:{"China": 50, "Thailand": 25, "India": 15, "USA": 10} } },
  southkorea: { name:"South Korea", country:"South Korea", capital:[37.57, 126.98], view:{lat:37,lng:128,altitude:1.2}, flag:'kr', highlight:false, question:'Status: South Korea', values:{ total:{"NorthKorea": 45, "USA": 35, "China": 20}, military:{"NorthKorea": 60, "USA": 40}, economy:{"China": 40, "USA": 35, "Japan": 15, "EU": 10}, diplomacy:{"USA": 45, "NorthKorea": 30, "China": 25} } },
  pakistan: { name:"Pakistan", country:"Pakistan", capital:[33.73, 73.09], view:{lat:30,lng:70,altitude:1.4}, flag:'pk', highlight:false, question:'Status: Pakistan', values:{ total:{"India": 45, "Afghanistan": 25, "China": 20, "USA": 10}, military:{"India": 55, "Afghanistan": 35, "China": 10}, economy:{"China": 45, "USA": 25, "Saudi": 15, "EU": 15}, diplomacy:{"China": 35, "India": 30, "USA": 20, "Afghanistan": 15} } },
  india: { name:"India", country:"India", capital:[28.61, 77.21], view:{lat:22,lng:79,altitude:1.55}, flag:'in', highlight:false, question:'Status: India', values:{ total:{"China": 45, "Pakistan": 25, "USA": 20, "Russia": 10}, military:{"China": 55, "Pakistan": 35, "Russia": 10}, economy:{"China": 35, "USA": 30, "EU": 20, "Russia": 15}, diplomacy:{"USA": 35, "China": 30, "Russia": 20, "Pakistan": 15} } },
  moldova: { name:"Moldova", country:"Moldova", capital:[47.01, 28.86], view:{lat:47,lng:29,altitude:1.15}, flag:'md', highlight:false, question:'Status: Moldova', values:{ total:{"Russia": 60, "EU": 25, "Romania": 15}, military:{"Russia": 85, "Romania": 15}, economy:{"Russia": 40, "EU": 40, "Romania": 20}, diplomacy:{"Russia": 50, "EU": 35, "Romania": 15} } },
  georgia: { name:"Georgia", country:"Georgia", capital:[41.72, 44.78], view:{lat:42,lng:44,altitude:1.2}, flag:'ge', highlight:false, question:'Status: Georgia', values:{ total:{"Russia": 65, "EU": 20, "USA": 15}, military:{"Russia": 90, "USA": 10}, economy:{"Russia": 45, "EU": 30, "Turkey": 15, "China": 10}, diplomacy:{"Russia": 55, "EU": 30, "USA": 15} } },
  armenia: { name:"Armenia", country:"Armenia", capital:[40.19, 44.51], view:{lat:40.3,lng:45,altitude:1.1}, flag:'am', highlight:false, question:'Status: Armenia', values:{ total:{"Azerbaijan": 40, "Russia": 35, "Turkey": 15, "USA": 10}, military:{"Azerbaijan": 55, "Russia": 25, "Turkey": 20}, economy:{"Russia": 55, "EU": 20, "Iran": 15, "USA": 10}, diplomacy:{"Russia": 40, "Azerbaijan": 30, "USA": 20, "Turkey": 10} } },
  azerbaijan: { name:"Azerbaijan", country:"Azerbaijan", capital:[40.41, 49.87], view:{lat:40.5,lng:48,altitude:1.2}, flag:'az', highlight:false, question:'Status: Azerbaijan', values:{ total:{"Russia": 30, "Turkey": 30, "Iran": 20, "USA": 20}, military:{"Russia": 35, "Turkey": 35, "Iran": 20, "Israel": 10}, economy:{"Turkey": 35, "EU": 30, "Russia": 20, "China": 15}, diplomacy:{"Turkey": 35, "Russia": 30, "USA": 20, "Iran": 15} } },
  serbia: { name:"Serbia", country:"Serbia", capital:[44.82, 20.46], view:{lat:44,lng:21,altitude:1.15}, flag:'rs', highlight:false, question:'Status: Serbia', values:{ total:{"EU": 40, "Russia": 25, "Kosovo": 20, "USA": 15}, military:{"Russia": 40, "Kosovo": 30, "USA": 20, "China": 10}, economy:{"EU": 55, "China": 20, "Russia": 15, "USA": 10}, diplomacy:{"EU": 45, "Russia": 25, "Kosovo": 20, "USA": 10} } },
  kosovo: { name:"Kosovo", country:"Kosovo", capital:[42.66, 21.17], view:{lat:42.6,lng:21,altitude:1.05}, flag:'xk', highlight:false, question:'Status: Kosovo', values:{ total:{"Serbia": 65, "EU": 20, "USA": 15}, military:{"Serbia": 70, "NATO": 30}, economy:{"EU": 55, "Serbia": 30, "USA": 15}, diplomacy:{"Serbia": 50, "EU": 30, "USA": 20} } },
  bosnia: { name:"Bosnia and Herzegovina", country:"Bosnia and Herz.", capital:[43.86, 18.41], view:{lat:44,lng:18,altitude:1.1}, flag:'ba', highlight:false, question:'Status: Bosnia and Herzegovina', values:{ total:{"Serbia": 35, "Croatia": 25, "EU": 25, "Russia": 15}, military:{"Serbia": 45, "Croatia": 30, "NATO": 25}, economy:{"EU": 50, "Croatia": 25, "Serbia": 15, "Turkey": 10}, diplomacy:{"EU": 40, "Serbia": 30, "Croatia": 20, "Russia": 10} } },
  croatia: { name:"Croatia", country:"Croatia", capital:[45.81, 15.98], view:{lat:45.3,lng:16.5,altitude:1.15}, flag:'hr', highlight:false, question:'Status: Croatia', values:{ total:{"EU": 45, "Serbia": 20, "Hungary": 15, "USA": 10, "Bosnia": 10}, military:{"NATO": 45, "USA": 25, "Serbia": 20, "Hungary": 10}, economy:{"EU": 70, "Hungary": 15, "USA": 15}, diplomacy:{"EU": 55, "Serbia": 25, "Bosnia": 10, "Hungary": 10} } },
  hungary: { name:"Hungary", country:"Hungary", capital:[47.5, 19.04], view:{lat:47.2,lng:19.5,altitude:1.15}, flag:'hu', highlight:false, question:'Status: Hungary', values:{ total:{"EU": 45, "Russia": 25, "USA": 15, "Ukraine": 15}, military:{"Russia": 40, "NATO": 35, "Ukraine": 25}, economy:{"EU": 55, "Russia": 25, "China": 10, "USA": 10}, diplomacy:{"EU": 50, "Russia": 30, "USA": 20} } },
  poland: { name:"Poland", country:"Poland", capital:[52.23, 21.01], view:{lat:52,lng:19.5,altitude:1.3}, flag:'pl', highlight:false, question:'Status: Poland', values:{ total:{"Russia": 50, "EU": 25, "USA": 15, "Belarus": 10}, military:{"Russia": 70, "Belarus": 20, "USA": 10}, economy:{"EU": 70, "USA": 15, "Ukraine": 15}, diplomacy:{"EU": 45, "Russia": 30, "USA": 25} } },
  finland: { name:"Finland", country:"Finland", capital:[60.17, 24.94], view:{lat:64,lng:26,altitude:1.35}, flag:'fi', highlight:false, question:'Status: Finland', values:{ total:{"Russia": 60, "EU": 20, "USA": 10, "Sweden": 10}, military:{"Russia": 85, "NATO": 15}, economy:{"EU": 60, "USA": 15, "Russia": 15, "Sweden": 10}, diplomacy:{"Russia": 45, "EU": 35, "NATO": 20} } },
  estonia: { name:"Estonia", country:"Estonia", capital:[59.44, 24.75], view:{lat:58.8,lng:25,altitude:1.1}, flag:'ee', highlight:false, question:'Status: Estonia', values:{ total:{"Russia": 65, "EU": 20, "USA": 15}, military:{"Russia": 85, "NATO": 15}, economy:{"EU": 65, "Finland": 15, "Russia": 10, "USA": 10}, diplomacy:{"Russia": 50, "EU": 30, "NATO": 20} } },
  latvia: { name:"Latvia", country:"Latvia", capital:[56.95, 24.11], view:{lat:56.9,lng:25,altitude:1.1}, flag:'lv', highlight:false, question:'Status: Latvia', values:{ total:{"Russia": 60, "EU": 20, "Belarus": 10, "USA": 10}, military:{"Russia": 80, "Belarus": 10, "NATO": 10}, economy:{"EU": 65, "Russia": 15, "USA": 10, "Lithuania": 10}, diplomacy:{"Russia": 50, "EU": 30, "NATO": 20} } },
  lithuania: { name:"Lithuania", country:"Lithuania", capital:[54.69, 25.28], view:{lat:56,lng:24,altitude:1.1}, flag:'lt', highlight:false, question:'Status: Lithuania', values:{ total:{"Russia": 55, "Belarus": 25, "EU": 20}, military:{"Russia": 70, "Belarus": 20, "NATO": 10}, economy:{"EU": 65, "Poland": 15, "Russia": 10, "USA": 10}, diplomacy:{"Russia": 45, "EU": 35, "Belarus": 20} } },
  philippines: { name:"Philippines", country:"Philippines", capital:[14.6, 120.98], view:{lat:13,lng:122,altitude:1.35}, flag:'ph', highlight:false, question:'Status: Philippines', values:{ total:{"China": 65, "USA": 25, "Japan": 10}, military:{"China": 75, "USA": 20, "Japan": 5}, economy:{"China": 40, "USA": 30, "Japan": 20, "EU": 10}, diplomacy:{"China": 55, "USA": 30, "Japan": 15} } },
  japan: { name:"Japan", country:"Japan", capital:[35.68, 139.69], view:{lat:37,lng:138,altitude:1.4}, flag:'jp', highlight:false, question:'Status: Japan', values:{ total:{"China": 45, "USA": 35, "NorthKorea": 10, "Russia": 10}, military:{"China": 50, "NorthKorea": 25, "USA": 15, "Russia": 10}, economy:{"China": 40, "USA": 35, "EU": 15, "SouthKorea": 10}, diplomacy:{"USA": 40, "China": 40, "SouthKorea": 10, "Russia": 10} } },
  mexico: { name:"Mexico", country:"Mexico", capital:[19.43, -99.13], view:{lat:23.5,lng:-102,altitude:1.45}, flag:'mx', highlight:false, question:'Status: Mexico', values:{ total:{"USA": 75, "China": 15, "EU": 10}, military:{"USA": 90, "China": 10}, economy:{"USA": 75, "China": 15, "EU": 10}, diplomacy:{"USA": 70, "China": 15, "EU": 15} } },
  panama: { name:"Panama", country:"Panama", capital:[8.98, -79.52], view:{lat:8.5,lng:-80,altitude:1.1}, flag:'pa', highlight:false, question:'Status: Panama', values:{ total:{"USA": 65, "China": 25, "EU": 10}, military:{"USA": 90, "China": 10}, economy:{"USA": 55, "China": 35, "EU": 10}, diplomacy:{"USA": 65, "China": 25, "Colombia": 10} } },
  canada: { name:"Canada", country:"Canada", capital:[45.42, -75.7], view:{lat:56,lng:-106,altitude:1.7}, flag:'ca', highlight:false, question:'Status: Canada', values:{ total:{"USA": 70, "China": 15, "EU": 15}, military:{"USA": 75, "Russia": 15, "China": 10}, economy:{"USA": 75, "EU": 15, "China": 10}, diplomacy:{"USA": 65, "EU": 20, "China": 15} } },
  denmark: { name:"Denmark", country:"Denmark", capital:[55.68, 12.57], view:{lat:56,lng:11,altitude:1.2}, flag:'dk', highlight:false, question:'Status: Denmark', values:{ total:{"USA": 50, "EU": 30, "UK": 20}, military:{"USA": 55, "NATO": 30, "Russia": 15}, economy:{"EU": 70, "USA": 20, "UK": 10}, diplomacy:{"USA": 45, "EU": 40, "UK": 15} } },
  germany: { name:"Germany", country:"Germany", capital:[52.52, 13.4], view:{lat:51.2,lng:10.5,altitude:1.25}, flag:'de', highlight:false, question:'Status: Germany', values:{ total:{"EU": 35, "USA": 35, "Russia": 20, "China": 10}, military:{"Russia": 50, "USA": 30, "NATO": 20}, economy:{"EU": 45, "China": 25, "USA": 20, "Russia": 10}, diplomacy:{"EU": 45, "USA": 30, "Russia": 15, "China": 10} } },
  france: { name:"France", country:"France", capital:[48.86, 2.35], view:{lat:46.7,lng:2.5,altitude:1.3}, flag:'fr', highlight:false, question:'Status: France', values:{ total:{"EU": 40, "USA": 25, "Russia": 20, "China": 15}, military:{"Russia": 45, "USA": 25, "NATO": 15, "Mali": 15}, economy:{"EU": 50, "USA": 20, "China": 20, "UK": 10}, diplomacy:{"EU": 45, "USA": 25, "Russia": 20, "UK": 10} } },
  uk: { name:"United Kingdom", country:"United Kingdom", capital:[51.51, -0.13], view:{lat:54,lng:-2.5,altitude:1.3}, flag:'gb', highlight:false, question:'Status: United Kingdom', values:{ total:{"USA": 40, "EU": 35, "Russia": 15, "China": 10}, military:{"Russia": 50, "USA": 30, "NATO": 20}, economy:{"EU": 45, "USA": 35, "China": 20}, diplomacy:{"USA": 45, "EU": 35, "Russia": 20} } },
  turkey: { name:"Turkey", country:"Turkey", capital:[39.93, 32.86], view:{lat:39,lng:35.5,altitude:1.35}, flag:'tr', highlight:false, question:'Status: Turkey', values:{ total:{"USA": 30, "Russia": 25, "EU": 25, "Syria": 10, "Greece": 10}, military:{"Russia": 35, "USA": 25, "Syria": 20, "Greece": 20}, economy:{"EU": 40, "Russia": 25, "China": 20, "USA": 15}, diplomacy:{"Russia": 35, "USA": 30, "EU": 25, "Syria": 10} } },
  syria: { name:"Syria", country:"Syria", capital:[33.51, 36.29], view:{lat:35,lng:38,altitude:1.25}, flag:'sy', highlight:false, question:'Status: Syria', values:{ total:{"Israel": 40, "Turkey": 30, "USA": 20, "Russia": 10}, military:{"Israel": 55, "Turkey": 30, "USA": 15}, economy:{"Turkey": 40, "USA": 20, "EU": 20, "Russia": 10, "Iran": 10}, diplomacy:{"Turkey": 35, "Israel": 25, "USA": 25, "Russia": 15} } },
  lebanon: { name:"Lebanon", country:"Lebanon", capital:[33.89, 35.5], view:{lat:33.9,lng:35.9,altitude:1.05}, flag:'lb', highlight:false, question:'Status: Lebanon', values:{ total:{"Israel": 65, "Iran": 20, "USA": 15}, military:{"Israel": 80, "Iran": 20}, economy:{"EU": 30, "USA": 30, "Iran": 20, "Syria": 20}, diplomacy:{"Israel": 45, "USA": 30, "Iran": 25} } },
  yemen: { name:"Yemen", country:"Yemen", capital:[15.37, 44.19], view:{lat:15.5,lng:47.5,altitude:1.3}, flag:'ye', highlight:false, question:'Status: Yemen', values:{ total:{"Saudi": 45, "Iran": 30, "USA": 15, "UAE": 10}, military:{"Saudi": 50, "Iran": 30, "USA": 20}, economy:{"Saudi": 45, "UAE": 25, "Iran": 15, "USA": 15}, diplomacy:{"Saudi": 45, "Iran": 30, "USA": 25} } },
  somalia: { name:"Somalia", country:"Somalia", capital:[2.05, 45.32], view:{lat:5.2,lng:46.2,altitude:1.35}, flag:'so', highlight:false, question:'Status: Somalia', values:{ total:{"Ethiopia": 35, "Kenya": 20, "UAE": 20, "USA": 15, "Turkey": 10}, military:{"Ethiopia": 40, "Kenya": 25, "USA": 20, "UAE": 15}, economy:{"UAE": 35, "Kenya": 25, "Turkey": 20, "USA": 20}, diplomacy:{"Ethiopia": 35, "UAE": 25, "USA": 20, "Kenya": 20} } },
  mali: { name:"Mali", country:"Mali", capital:[12.64, -8.0], view:{lat:17.6,lng:-2,altitude:1.4}, flag:'ml', highlight:false, question:'Status: Mali', values:{ total:{"Russia": 40, "France": 25, "Algeria": 20, "BurkinaFaso": 15}, military:{"Russia": 55, "France": 20, "Algeria": 15, "Niger": 10}, economy:{"Russia": 35, "China": 25, "Algeria": 20, "EU": 20}, diplomacy:{"Russia": 45, "Algeria": 25, "France": 15, "EU": 15} } },
  niger: { name:"Niger", country:"Niger", capital:[13.51, 2.11], view:{lat:17.6,lng:9,altitude:1.4}, flag:'ne', highlight:false, question:'Status: Niger', values:{ total:{"Russia": 35, "Nigeria": 25, "France": 20, "Mali": 10, "BurkinaFaso": 10}, military:{"Russia": 45, "Nigeria": 30, "France": 15, "Mali": 10}, economy:{"Russia": 30, "Nigeria": 25, "China": 25, "EU": 20}, diplomacy:{"Russia": 40, "Nigeria": 25, "France": 20, "EU": 15} } },
  burkinafaso: { name:"Burkina Faso", country:"Burkina Faso", capital:[12.37, -1.52], view:{lat:12.3,lng:-1.7,altitude:1.2}, flag:'bf', highlight:false, question:'Status: Burkina Faso', values:{ total:{"Russia": 45, "France": 20, "Mali": 20, "Niger": 15}, military:{"Russia": 55, "Mali": 20, "Niger": 15, "France": 10}, economy:{"Russia": 35, "China": 25, "EU": 25, "Mali": 15}, diplomacy:{"Russia": 50, "France": 20, "Mali": 15, "EU": 15} } },
  drcongo: { name:"DR Congo", country:"Dem. Rep. Congo", capital:[-4.32, 15.31], view:{lat:-2.9,lng:23.3,altitude:1.5}, flag:'cd', highlight:false, question:'Status: DR Congo', values:{ total:{"Rwanda": 55, "Uganda": 20, "USA": 15, "China": 10}, military:{"Rwanda": 65, "Uganda": 25, "Burundi": 10}, economy:{"China": 40, "Rwanda": 25, "USA": 20, "EU": 15}, diplomacy:{"Rwanda": 45, "USA": 25, "Uganda": 15, "EU": 15} } },
  ethiopia: { name:"Ethiopia", country:"Ethiopia", capital:[9.03, 38.74], view:{lat:9.1,lng:40.5,altitude:1.4}, flag:'et', highlight:false, question:'Status: Ethiopia', values:{ total:{"Eritrea": 35, "Sudan": 25, "Somalia": 15, "USA": 15, "UAE": 10}, military:{"Eritrea": 45, "Sudan": 30, "Somalia": 15, "Egypt": 10}, economy:{"China": 35, "UAE": 25, "USA": 20, "EU": 20}, diplomacy:{"Eritrea": 30, "Sudan": 25, "USA": 25, "UAE": 20} } },
  afghanistan: { name:"Afghanistan", country:"Afghanistan", capital:[34.53, 69.17], view:{lat:33.9,lng:67.7,altitude:1.35}, flag:'af', highlight:false, question:'Status: Afghanistan', values:{ total:{"Pakistan": 55, "Iran": 20, "China": 15, "USA": 10}, military:{"Pakistan": 75, "Iran": 15, "China": 10}, economy:{"Pakistan": 40, "China": 25, "Iran": 20, "USA": 15}, diplomacy:{"Pakistan": 45, "China": 20, "Iran": 20, "USA": 15} } },
  northkorea: { name:"North Korea", country:"North Korea", capital:[39.03, 125.75], view:{lat:40.3,lng:127,altitude:1.2}, flag:'kp', highlight:false, question:'Status: North Korea', values:{ total:{"USA": 45, "SouthKorea": 30, "China": 15, "Russia": 10}, military:{"USA": 55, "SouthKorea": 35, "Russia": 10}, economy:{"China": 70, "Russia": 20, "SouthKorea": 10}, diplomacy:{"USA": 40, "China": 30, "SouthKorea": 20, "Russia": 10} } },
  russia: { name:"Russia", country:"Russia", capital:[55.76, 37.62], view:{lat:60,lng:90,altitude:1.85}, flag:'ru', highlight:false, question:'Status: Russia', values:{ total:{"USA": 35, "EU": 30, "Ukraine": 20, "China": 15}, military:{"Ukraine": 55, "USA": 25, "NATO": 20}, economy:{"EU": 40, "China": 35, "USA": 15, "India": 10}, diplomacy:{"USA": 40, "EU": 30, "China": 20, "Ukraine": 10} } },
  china: { name:"China", country:"China", capital:[39.9, 116.4], view:{lat:35,lng:105,altitude:1.65}, flag:'cn', highlight:false, question:'Status: China', values:{ total:{"USA": 55, "Taiwan": 15, "EU": 15, "India": 10, "Japan": 5}, military:{"USA": 60, "Taiwan": 20, "Japan": 10, "India": 10}, economy:{"USA": 45, "EU": 25, "Japan": 15, "SouthKorea": 15}, diplomacy:{"USA": 55, "EU": 20, "Taiwan": 15, "Japan": 10} } },
  usa: { name:"United States", country:"United States of America", capital:[38.9, -77.04], view:{lat:39.8,lng:-98.6,altitude:1.65}, flag:'us', highlight:false, question:'Status: United States', values:{ total:{"China": 35, "Russia": 20, "EU": 20, "Mexico": 10, "Canada": 10, "Israel": 5}, military:{"Russia": 35, "China": 35, "Iran": 15, "NorthKorea": 15}, economy:{"China": 40, "EU": 30, "Mexico": 15, "Canada": 15}, diplomacy:{"China": 35, "Russia": 25, "EU": 25, "Israel": 15} } },
  austria: { name:"Austria", country:"Austria", capital:[48.21, 16.37], view:{lat:47.6,lng:14.1,altitude:1.15}, flag:'at', highlight:false, question:"Status: Austria", values:{ total:{"EU": 55, "Germany": 15, "USA": 15, "Russia": 15}, military:{"Russia": 32, "USA": 30, "Germany": 20, "EU": 18}, economy:{"EU": 63, "Germany": 15, "USA": 13, "Russia": 9}, diplomacy:{"EU": 61, "Germany": 14, "USA": 13, "Russia": 12} } },
  belgium: { name:"Belgium", country:"Belgium", capital:[50.85, 4.35], view:{lat:50.6,lng:4.6,altitude:1.05}, flag:'be', highlight:false, question:"Status: Belgium", values:{ total:{"EU": 60, "France": 15, "Netherlands": 15, "USA": 10}, military:{"France": 29, "Netherlands": 25, "EU": 23, "USA": 23}, economy:{"EU": 66, "Netherlands": 14, "France": 12, "USA": 8}, diplomacy:{"EU": 65, "France": 13, "Netherlands": 13, "USA": 9} } },
  bulgaria: { name:"Bulgaria", country:"Bulgaria", capital:[42.7, 23.32], view:{lat:42.7,lng:25.5,altitude:1.15}, flag:'bg', highlight:false, question:"Status: Bulgaria", values:{ total:{"EU": 45, "Russia": 30, "Turkey": 15, "USA": 10}, military:{"Russia": 51, "Turkey": 22, "USA": 16, "EU": 11}, economy:{"EU": 58, "Russia": 21, "Turkey": 12, "USA": 9}, diplomacy:{"EU": 53, "Russia": 26, "Turkey": 12, "USA": 9} } },
  cyprus: { name:"Cyprus", country:"Cyprus", capital:[35.19, 33.38], view:{lat:35.1,lng:33.4,altitude:1.05}, flag:'cy', highlight:false, question:"Status: Cyprus", values:{ total:{"Turkey": 45, "EU": 25, "UK": 15, "Greece": 15}, military:{"Turkey": 58, "Greece": 19, "UK": 17, "EU": 6}, economy:{"Turkey": 38, "EU": 34, "UK": 15, "Greece": 13}, diplomacy:{"Turkey": 40, "EU": 32, "UK": 15, "Greece": 13} } },
  czechia: { name:"Czechia", country:"Czechia", capital:[50.08, 14.44], view:{lat:49.8,lng:15.5,altitude:1.1}, flag:'cz', highlight:false, question:"Status: Czechia", values:{ total:{"EU": 50, "Germany": 25, "USA": 10, "Russia": 10, "Slovakia": 5}, military:{"Germany": 34, "Russia": 21, "USA": 20, "EU": 16, "Slovakia": 9}, economy:{"EU": 57, "Germany": 25, "USA": 8, "Russia": 6, "Slovakia": 4}, diplomacy:{"EU": 55, "Germany": 24, "USA": 9, "Russia": 8, "Slovakia": 4} } },
  greece: { name:"Greece", country:"Greece", capital:[37.98, 23.73], view:{lat:39.0,lng:22.0,altitude:1.2}, flag:'gr', highlight:false, question:"Status: Greece", values:{ total:{"Turkey": 40, "EU": 30, "USA": 20, "UK": 10}, military:{"Turkey": 53, "USA": 29, "UK": 11, "EU": 7}, economy:{"EU": 39, "Turkey": 32, "USA": 19, "UK": 10}, diplomacy:{"EU": 37, "Turkey": 34, "USA": 19, "UK": 10} } },
  ireland: { name:"Ireland", country:"Ireland", capital:[53.35, -6.26], view:{lat:53.2,lng:-8.2,altitude:1.15}, flag:'ie', highlight:false, question:"Status: Ireland", values:{ total:{"EU": 50, "UK": 35, "USA": 15}, military:{"UK": 55, "USA": 29, "EU": 16}, economy:{"EU": 57, "UK": 31, "USA": 12}, diplomacy:{"EU": 55, "UK": 32, "USA": 13} } },
  italy: { name:"Italy", country:"Italy", capital:[41.9, 12.5], view:{lat:42.8,lng:12.8,altitude:1.3}, flag:'it', highlight:false, question:"Status: Italy", values:{ total:{"EU": 45, "USA": 20, "France": 15, "China": 10, "Libya": 10}, military:{"USA": 36, "France": 23, "Libya": 17, "EU": 13, "China": 11}, economy:{"EU": 52, "USA": 17, "France": 13, "China": 11, "Libya": 7}, diplomacy:{"EU": 52, "USA": 18, "France": 14, "China": 8, "Libya": 8} } },
  luxembourg: { name:"Luxembourg", country:"Luxembourg", capital:[49.61, 6.13], view:{lat:49.8,lng:6.1,altitude:1.0}, flag:'lu', highlight:false, question:"Status: Luxembourg", values:{ total:{"EU": 60, "Germany": 20, "France": 20}, military:{"France": 42, "Germany": 34, "EU": 24}, economy:{"EU": 65, "Germany": 19, "France": 16}, diplomacy:{"EU": 64, "Germany": 18, "France": 18} } },
  netherlands: { name:"Netherlands", country:"Netherlands", capital:[52.37, 4.9], view:{lat:52.2,lng:5.3,altitude:1.1}, flag:'nl', highlight:false, question:"Status: Netherlands", values:{ total:{"EU": 45, "Germany": 25, "USA": 20, "UK": 10}, military:{"USA": 38, "Germany": 33, "UK": 15, "EU": 14}, economy:{"EU": 51, "Germany": 24, "USA": 16, "UK": 9}, diplomacy:{"EU": 50, "Germany": 24, "USA": 17, "UK": 9} } },
  portugal: { name:"Portugal", country:"Portugal", capital:[38.72, -9.14], view:{lat:39.6,lng:-8.0,altitude:1.15}, flag:'pt', highlight:false, question:"Status: Portugal", values:{ total:{"EU": 55, "Spain": 25, "USA": 10, "Brazil": 10}, military:{"Spain": 39, "USA": 22, "Brazil": 20, "EU": 19}, economy:{"EU": 63, "Spain": 22, "USA": 8, "Brazil": 7}, diplomacy:{"EU": 61, "Spain": 22, "USA": 9, "Brazil": 8} } },
  romania: { name:"Romania", country:"Romania", capital:[44.43, 26.1], view:{lat:45.9,lng:25.0,altitude:1.2}, flag:'ro', highlight:false, question:"Status: Romania", values:{ total:{"EU": 45, "Russia": 25, "USA": 15, "Moldova": 10, "Hungary": 5}, military:{"Russia": 43, "USA": 24, "Moldova": 15, "EU": 11, "Hungary": 7}, economy:{"EU": 57, "Russia": 17, "USA": 14, "Moldova": 8, "Hungary": 4}, diplomacy:{"EU": 52, "Russia": 22, "USA": 14, "Moldova": 8, "Hungary": 4} } },
  slovakia: { name:"Slovakia", country:"Slovakia", capital:[48.15, 17.11], view:{lat:48.7,lng:19.7,altitude:1.1}, flag:'sk', highlight:false, question:"Status: Slovakia", values:{ total:{"EU": 45, "Czechia": 20, "Hungary": 20, "Russia": 15}, military:{"Czechia": 31, "Hungary": 30, "Russia": 27, "EU": 12}, economy:{"EU": 58, "Czechia": 16, "Hungary": 16, "Russia": 10}, diplomacy:{"EU": 53, "Czechia": 17, "Hungary": 17, "Russia": 13} } },
  slovenia: { name:"Slovenia", country:"Slovenia", capital:[46.05, 14.51], view:{lat:46.1,lng:14.8,altitude:1.05}, flag:'si', highlight:false, question:"Status: Slovenia", values:{ total:{"EU": 55, "Croatia": 15, "Austria": 15, "Italy": 15}, military:{"Croatia": 29, "Austria": 29, "Italy": 23, "EU": 19}, economy:{"EU": 64, "Italy": 14, "Croatia": 11, "Austria": 11}, diplomacy:{"EU": 62, "Italy": 14, "Croatia": 12, "Austria": 12} } },
  spain: { name:"Spain", country:"Spain", capital:[40.42, -3.7], view:{lat:40.2,lng:-3.6,altitude:1.3}, flag:'es', highlight:false, question:"Status: Spain", values:{ total:{"EU": 45, "France": 20, "USA": 15, "Morocco": 10, "Germany": 10}, military:{"France": 31, "USA": 27, "Morocco": 17, "EU": 13, "Germany": 12}, economy:{"EU": 52, "France": 18, "USA": 13, "Germany": 10, "Morocco": 7}, diplomacy:{"EU": 51, "France": 18, "USA": 13, "Germany": 10, "Morocco": 8} } },
  sweden: { name:"Sweden", country:"Sweden", capital:[59.33, 18.07], view:{lat:62.0,lng:15.0,altitude:1.4}, flag:'se', highlight:false, question:"Status: Sweden", values:{ total:{"Russia": 40, "EU": 30, "NATO": 20, "USA": 10}, military:{"Russia": 53, "NATO": 29, "USA": 12, "EU": 6}, economy:{"EU": 48, "Russia": 34, "USA": 12, "NATO": 6}, diplomacy:{"EU": 37, "Russia": 36, "NATO": 18, "USA": 9} } },
  norway: { name:"Norway", country:"Norway", capital:[59.91, 10.75], view:{lat:64.5,lng:11.5,altitude:1.45}, flag:'no', highlight:false, question:"Status: Norway", values:{ total:{"Russia": 45, "NATO": 25, "EU": 20, "USA": 10}, military:{"Russia": 54, "NATO": 32, "USA": 11, "EU": 3}, economy:{"Russia": 43, "EU": 35, "USA": 13, "NATO": 9}, diplomacy:{"Russia": 42, "EU": 25, "NATO": 23, "USA": 10} } },
  iceland: { name:"Iceland", country:"Iceland", capital:[64.15, -21.94], view:{lat:65.0,lng:-18.7,altitude:1.2}, flag:'is', highlight:false, question:"Status: Iceland", values:{ total:{"USA": 40, "NATO": 30, "EU": 20, "Denmark": 10}, military:{"USA": 46, "NATO": 40, "Denmark": 10, "EU": 4}, economy:{"USA": 48, "EU": 32, "NATO": 10, "Denmark": 10}, diplomacy:{"USA": 39, "NATO": 27, "EU": 25, "Denmark": 9} } },
  switzerland: { name:"Switzerland", country:"Switzerland", capital:[46.95, 7.45], view:{lat:46.8,lng:8.2,altitude:1.1}, flag:'ch', highlight:false, question:"Status: Switzerland", values:{ total:{"EU": 60, "USA": 20, "Germany": 10, "France": 10}, military:{"USA": 45, "EU": 21, "France": 19, "Germany": 15}, economy:{"EU": 66, "USA": 16, "Germany": 10, "France": 8}, diplomacy:{"EU": 65, "USA": 17, "Germany": 9, "France": 9} } },
  albania: { name:"Albania", country:"Albania", capital:[41.33, 19.82], view:{lat:41.2,lng:20.1,altitude:1.1}, flag:'al', highlight:false, question:"Status: Albania", values:{ total:{"EU": 40, "USA": 25, "Serbia": 15, "Greece": 10, "Italy": 10}, military:{"USA": 41, "Serbia": 22, "Greece": 15, "Italy": 12, "EU": 10}, economy:{"EU": 49, "USA": 22, "Serbia": 11, "Italy": 10, "Greece": 8}, diplomacy:{"EU": 47, "USA": 23, "Serbia": 12, "Italy": 10, "Greece": 8} } },
  northmacedonia: { name:"North Macedonia", country:"Macedonia", capital:[41.99, 21.43], view:{lat:41.6,lng:21.7,altitude:1.05}, flag:'mk', highlight:false, question:"Status: North Macedonia", values:{ total:{"EU": 40, "Bulgaria": 25, "Serbia": 15, "Greece": 10, "USA": 10}, military:{"Bulgaria": 37, "Serbia": 22, "USA": 16, "Greece": 15, "EU": 10}, economy:{"EU": 51, "Bulgaria": 20, "Serbia": 12, "USA": 9, "Greece": 8}, diplomacy:{"EU": 48, "Bulgaria": 21, "Serbia": 13, "Greece": 9, "USA": 9} } },
  montenegro: { name:"Montenegro", country:"Montenegro", capital:[42.44, 19.26], view:{lat:42.7,lng:19.4,altitude:1.05}, flag:'me', highlight:false, question:"Status: Montenegro", values:{ total:{"Serbia": 40, "EU": 35, "Russia": 15, "Croatia": 10}, military:{"Serbia": 54, "Russia": 24, "Croatia": 14, "EU": 8}, economy:{"EU": 47, "Serbia": 34, "Russia": 11, "Croatia": 8}, diplomacy:{"EU": 43, "Serbia": 34, "Russia": 14, "Croatia": 9} } },
  belarus: { name:"Belarus", country:"Belarus", capital:[53.9, 27.56], view:{lat:53.7,lng:28.0,altitude:1.25}, flag:'by', highlight:false, question:"Status: Belarus", values:{ total:{"Russia": 75, "EU": 10, "Ukraine": 10, "Poland": 5}, military:{"Russia": 84, "Ukraine": 9, "Poland": 5, "EU": 2}, economy:{"Russia": 67, "EU": 17, "Ukraine": 11, "Poland": 5}, diplomacy:{"Russia": 73, "EU": 13, "Ukraine": 9, "Poland": 5} } },
  northerncyprus: { name:"Northern Cyprus", country:"N. Cyprus", capital:[35.19, 33.38], view:{lat:35.3,lng:33.4,altitude:1.0}, flag:'cy', highlight:false, question:"Status: Northern Cyprus", values:{ total:{"Turkey": 80, "Cyprus": 10, "EU": 10}, military:{"Turkey": 87, "Cyprus": 11, "EU": 2}, economy:{"Turkey": 76, "EU": 15, "Cyprus": 9}, diplomacy:{"Turkey": 77, "EU": 14, "Cyprus": 9} } },
  egypt: { name:"Egypt", country:"Egypt", capital:[30.04, 31.24], view:{lat:26.8,lng:30.8,altitude:1.4}, flag:'eg', highlight:false, question:"Status: Egypt", values:{ total:{"Israel": 30, "USA": 30, "Saudi": 20, "Ethiopia": 20}, military:{"USA": 32, "Israel": 29, "Saudi": 20, "Ethiopia": 19}, economy:{"USA": 33, "Israel": 29, "Saudi": 19, "Ethiopia": 19}, diplomacy:{"USA": 32, "Israel": 29, "Saudi": 20, "Ethiopia": 19} } },
  libya: { name:"Libya", country:"Libya", capital:[32.9, 13.19], view:{lat:26.3,lng:17.2,altitude:1.45}, flag:'ly', highlight:false, question:"Status: Libya", values:{ total:{"Turkey": 30, "Russia": 25, "Egypt": 20, "UAE": 15, "Italy": 10}, military:{"Turkey": 29, "Russia": 29, "Egypt": 19, "UAE": 15, "Italy": 8}, economy:{"Turkey": 31, "Russia": 21, "Egypt": 20, "UAE": 15, "Italy": 13}, diplomacy:{"Turkey": 29, "Russia": 26, "Egypt": 19, "UAE": 15, "Italy": 11} } },
  morocco: { name:"Morocco", country:"Morocco", capital:[34.02, -6.84], view:{lat:31.8,lng:-6.0,altitude:1.3}, flag:'ma', highlight:false, question:"Status: Morocco", values:{ total:{"Algeria": 35, "Spain": 25, "EU": 25, "USA": 15}, military:{"Algeria": 46, "Spain": 26, "USA": 22, "EU": 6}, economy:{"EU": 32, "Algeria": 29, "Spain": 25, "USA": 14}, diplomacy:{"EU": 31, "Algeria": 30, "Spain": 25, "USA": 14} } },
  algeria: { name:"Algeria", country:"Algeria", capital:[36.75, 3.06], view:{lat:28.0,lng:2.0,altitude:1.55}, flag:'dz', highlight:false, question:"Status: Algeria", values:{ total:{"France": 35, "Morocco": 25, "Russia": 20, "EU": 20}, military:{"France": 38, "Morocco": 30, "Russia": 28, "EU": 4}, economy:{"France": 37, "EU": 27, "Morocco": 22, "Russia": 14}, diplomacy:{"France": 35, "EU": 25, "Morocco": 22, "Russia": 18} } },
  tunisia: { name:"Tunisia", country:"Tunisia", capital:[36.81, 10.18], view:{lat:33.9,lng:9.6,altitude:1.2}, flag:'tn', highlight:false, question:"Status: Tunisia", values:{ total:{"EU": 40, "France": 25, "Algeria": 20, "Libya": 15}, military:{"France": 35, "Algeria": 31, "Libya": 23, "EU": 11}, economy:{"EU": 49, "France": 23, "Algeria": 16, "Libya": 12}, diplomacy:{"EU": 47, "France": 24, "Algeria": 17, "Libya": 12} } },
  jordan: { name:"Jordan", country:"Jordan", capital:[31.95, 35.93], view:{lat:31.2,lng:36.6,altitude:1.15}, flag:'jo', highlight:false, question:"Status: Jordan", values:{ total:{"Israel": 40, "USA": 30, "Saudi": 15, "Palestine": 15}, military:{"Israel": 39, "USA": 32, "Saudi": 15, "Palestine": 14}, economy:{"Israel": 38, "USA": 33, "Saudi": 15, "Palestine": 14}, diplomacy:{"Israel": 39, "USA": 32, "Saudi": 15, "Palestine": 14} } },
  iraq: { name:"Iraq", country:"Iraq", capital:[33.31, 44.36], view:{lat:33.2,lng:44.4,altitude:1.3}, flag:'iq', highlight:false, question:"Status: Iraq", values:{ total:{"USA": 40, "Iran": 35, "Turkey": 25}, military:{"USA": 42, "Iran": 34, "Turkey": 24}, economy:{"USA": 44, "Iran": 33, "Turkey": 23}, diplomacy:{"USA": 42, "Iran": 34, "Turkey": 24} } },
  saudiarabia: { name:"Saudi Arabia", country:"Saudi Arabia", capital:[24.71, 46.68], view:{lat:24.6,lng:45.1,altitude:1.5}, flag:'sa', highlight:false, question:"Status: Saudi Arabia", values:{ total:{"Iran": 40, "USA": 40, "Yemen": 20}, military:{"USA": 42, "Iran": 39, "Yemen": 19}, economy:{"USA": 43, "Iran": 38, "Yemen": 19}, diplomacy:{"USA": 43, "Iran": 38, "Yemen": 19} } },
  unitedarabemirates: { name:"United Arab Emirates", country:"United Arab Emirates", capital:[24.45, 54.38], view:{lat:24.2,lng:54.3,altitude:1.2}, flag:'ae', highlight:false, question:"Status: United Arab Emirates", values:{ total:{"Iran": 40, "Saudi": 30, "USA": 30}, military:{"Iran": 39, "USA": 32, "Saudi": 29}, economy:{"Iran": 38, "USA": 33, "Saudi": 29}, diplomacy:{"Iran": 39, "USA": 32, "Saudi": 29} } },
  qatar: { name:"Qatar", country:"Qatar", capital:[25.29, 51.53], view:{lat:25.3,lng:51.2,altitude:1.05}, flag:'qa', highlight:false, question:"Status: Qatar", values:{ total:{"Saudi": 35, "UAE": 25, "USA": 25, "Iran": 15}, military:{"Saudi": 34, "USA": 27, "UAE": 24, "Iran": 15}, economy:{"Saudi": 34, "USA": 28, "UAE": 24, "Iran": 14}, diplomacy:{"Saudi": 34, "USA": 27, "UAE": 24, "Iran": 15} } },
  kuwait: { name:"Kuwait", country:"Kuwait", capital:[29.38, 47.99], view:{lat:29.3,lng:47.5,altitude:1.05}, flag:'kw', highlight:false, question:"Status: Kuwait", values:{ total:{"Iraq": 35, "Iran": 30, "Saudi": 20, "USA": 15}, military:{"Iraq": 34, "Iran": 30, "Saudi": 20, "USA": 16}, economy:{"Iraq": 34, "Iran": 29, "Saudi": 20, "USA": 17}, diplomacy:{"Iraq": 34, "Iran": 30, "Saudi": 20, "USA": 16} } },
  oman: { name:"Oman", country:"Oman", capital:[23.61, 58.59], view:{lat:21.5,lng:57.0,altitude:1.3}, flag:'om', highlight:false, question:"Status: Oman", values:{ total:{"Iran": 35, "Saudi": 30, "UAE": 20, "USA": 15}, military:{"Iran": 34, "Saudi": 30, "UAE": 20, "USA": 16}, economy:{"Iran": 34, "Saudi": 29, "UAE": 20, "USA": 17}, diplomacy:{"Iran": 34, "Saudi": 30, "UAE": 20, "USA": 16} } },
  westernsahara: { name:"Western Sahara", country:"W. Sahara", capital:[27.13, -13.19], view:{lat:24.2,lng:-13.0,altitude:1.25}, flag:'eh', highlight:false, question:"Status: Western Sahara", values:{ total:{"Morocco": 65, "Algeria": 25, "Spain": 10}, military:{"Morocco": 66, "Algeria": 26, "Spain": 8}, economy:{"Morocco": 64, "Algeria": 24, "Spain": 12}, diplomacy:{"Morocco": 64, "Algeria": 25, "Spain": 11} } },
  mauritania: { name:"Mauritania", country:"Mauritania", capital:[18.09, -15.95], view:{lat:21.0,lng:-11.0,altitude:1.4}, flag:'mr', highlight:false, question:"Status: Mauritania", values:{ total:{"Mali": 35, "France": 25, "EU": 20, "Algeria": 20}, military:{"Mali": 43, "France": 28, "Algeria": 25, "EU": 4}, economy:{"Mali": 30, "EU": 27, "France": 26, "Algeria": 17}, diplomacy:{"Mali": 31, "France": 26, "EU": 25, "Algeria": 18} } },
  senegal: { name:"Senegal", country:"Senegal", capital:[14.72, -17.47], view:{lat:14.4,lng:-14.5,altitude:1.2}, flag:'sn', highlight:false, question:"Status: Senegal", values:{ total:{"France": 35, "EU": 30, "Mali": 20, "USA": 15}, military:{"France": 44, "Mali": 27, "USA": 22, "EU": 7}, economy:{"EU": 37, "France": 33, "Mali": 16, "USA": 14}, diplomacy:{"EU": 35, "France": 34, "Mali": 17, "USA": 14} } },
  gambia: { name:"Gambia", country:"Gambia", capital:[13.45, -16.58], view:{lat:13.4,lng:-15.5,altitude:1.05}, flag:'gm', highlight:false, question:"Status: Gambia", values:{ total:{"Senegal": 55, "EU": 25, "UK": 20}, military:{"Senegal": 72, "UK": 22, "EU": 6}, economy:{"Senegal": 46, "EU": 33, "UK": 21}, diplomacy:{"Senegal": 49, "EU": 31, "UK": 20} } },
  guineabissau: { name:"Guinea-Bissau", country:"Guinea-Bissau", capital:[11.88, -15.62], view:{lat:12.0,lng:-15.2,altitude:1.05}, flag:'gw', highlight:false, question:"Status: Guinea-Bissau", values:{ total:{"Senegal": 40, "Guinea": 30, "EU": 30}, military:{"Senegal": 53, "Guinea": 40, "EU": 7}, economy:{"EU": 40, "Senegal": 34, "Guinea": 26}, diplomacy:{"EU": 38, "Senegal": 35, "Guinea": 27} } },
  guinea: { name:"Guinea", country:"Guinea", capital:[9.64, -13.58], view:{lat:10.5,lng:-11.0,altitude:1.2}, flag:'gn', highlight:false, question:"Status: Guinea", values:{ total:{"Mali": 30, "France": 25, "China": 25, "EU": 20}, military:{"Mali": 41, "France": 31, "China": 23, "EU": 5}, economy:{"China": 30, "EU": 24, "Mali": 23, "France": 23}, diplomacy:{"Mali": 26, "France": 26, "EU": 25, "China": 23} } },
  sierraleone: { name:"Sierra Leone", country:"Sierra Leone", capital:[8.48, -13.23], view:{lat:8.5,lng:-11.8,altitude:1.1}, flag:'sl', highlight:false, question:"Status: Sierra Leone", values:{ total:{"UK": 35, "EU": 30, "Guinea": 20, "USA": 15}, military:{"UK": 42, "Guinea": 28, "USA": 23, "EU": 7}, economy:{"EU": 37, "UK": 33, "Guinea": 16, "USA": 14}, diplomacy:{"EU": 35, "UK": 34, "Guinea": 17, "USA": 14} } },
  liberia: { name:"Liberia", country:"Liberia", capital:[6.32, -10.81], view:{lat:6.5,lng:-9.3,altitude:1.1}, flag:'lr', highlight:false, question:"Status: Liberia", values:{ total:{"USA": 45, "EU": 30, "Guinea": 25}, military:{"USA": 62, "Guinea": 31, "EU": 7}, economy:{"USA": 42, "EU": 38, "Guinea": 20}, diplomacy:{"USA": 43, "EU": 36, "Guinea": 21} } },
  cotedivoire: { name:"C\u00f4te d'Ivoire", country:"C\u00f4te d'Ivoire", capital:[6.83, -5.29], view:{lat:7.6,lng:-5.6,altitude:1.2}, flag:'ci', highlight:false, question:"Status: C\u00f4te d'Ivoire", values:{ total:{"France": 40, "EU": 25, "BurkinaFaso": 20, "Mali": 15}, military:{"France": 48, "BurkinaFaso": 26, "Mali": 20, "EU": 6}, economy:{"France": 40, "EU": 32, "BurkinaFaso": 16, "Mali": 12}, diplomacy:{"France": 40, "EU": 30, "BurkinaFaso": 17, "Mali": 13} } },
  ghana: { name:"Ghana", country:"Ghana", capital:[5.6, -0.19], view:{lat:7.9,lng:-1.2,altitude:1.2}, flag:'gh', highlight:false, question:"Status: Ghana", values:{ total:{"Nigeria": 30, "EU": 30, "China": 25, "USA": 15}, military:{"Nigeria": 44, "China": 24, "USA": 24, "EU": 8}, economy:{"EU": 36, "China": 29, "Nigeria": 22, "USA": 13}, diplomacy:{"EU": 37, "Nigeria": 26, "China": 23, "USA": 14} } },
  togo: { name:"Togo", country:"Togo", capital:[6.14, 1.22], view:{lat:8.6,lng:1.0,altitude:1.1}, flag:'tg', highlight:false, question:"Status: Togo", values:{ total:{"Ghana": 35, "Nigeria": 30, "France": 20, "EU": 15}, military:{"Ghana": 41, "Nigeria": 35, "France": 21, "EU": 3}, economy:{"Ghana": 31, "Nigeria": 27, "France": 21, "EU": 21}, diplomacy:{"Ghana": 32, "Nigeria": 27, "France": 21, "EU": 20} } },
  benin: { name:"Benin", country:"Benin", capital:[6.5, 2.62], view:{lat:9.3,lng:2.6,altitude:1.15}, flag:'bj', highlight:false, question:"Status: Benin", values:{ total:{"Nigeria": 45, "France": 25, "Niger": 15, "EU": 15}, military:{"Nigeria": 53, "France": 27, "Niger": 17, "EU": 3}, economy:{"Nigeria": 39, "France": 27, "EU": 21, "Niger": 13}, diplomacy:{"Nigeria": 41, "France": 26, "EU": 19, "Niger": 14} } },
  nigeria: { name:"Nigeria", country:"Nigeria", capital:[9.08, 7.49], view:{lat:9.6,lng:7.5,altitude:1.35}, flag:'ng', highlight:false, question:"Status: Nigeria", values:{ total:{"USA": 30, "China": 25, "EU": 25, "Niger": 10, "UK": 10}, military:{"USA": 45, "China": 23, "Niger": 14, "UK": 12, "EU": 6}, economy:{"EU": 29, "China": 28, "USA": 26, "UK": 9, "Niger": 8}, diplomacy:{"EU": 30, "USA": 28, "China": 23, "UK": 10, "Niger": 9} } },
  cameroon: { name:"Cameroon", country:"Cameroon", capital:[3.85, 11.5], view:{lat:5.7,lng:12.3,altitude:1.25}, flag:'cm', highlight:false, question:"Status: Cameroon", values:{ total:{"Nigeria": 35, "France": 30, "China": 20, "Chad": 15}, military:{"Nigeria": 39, "France": 30, "Chad": 17, "China": 14}, economy:{"France": 31, "Nigeria": 30, "China": 26, "Chad": 13}, diplomacy:{"Nigeria": 33, "France": 33, "China": 20, "Chad": 14} } },
  centralafricanrepublic: { name:"Central African Republic", country:"Central African Rep.", capital:[4.39, 18.56], view:{lat:6.6,lng:20.9,altitude:1.3}, flag:'cf', highlight:false, question:"Status: Central African Republic", values:{ total:{"Russia": 45, "Chad": 25, "France": 15, "Sudan": 15}, military:{"Russia": 50, "Chad": 23, "Sudan": 14, "France": 13}, economy:{"Russia": 39, "Chad": 26, "France": 19, "Sudan": 16}, diplomacy:{"Russia": 45, "Chad": 24, "France": 17, "Sudan": 14} } },
  congo: { name:"Congo", country:"Congo", capital:[-4.26, 15.24], view:{lat:-1.4,lng:15.6,altitude:1.25}, flag:'cg', highlight:false, question:"Status: Congo", values:{ total:{"China": 40, "France": 30, "DRCongo": 15, "EU": 15}, military:{"France": 38, "China": 37, "DRCongo": 21, "EU": 4}, economy:{"China": 45, "France": 27, "EU": 17, "DRCongo": 11}, diplomacy:{"China": 37, "France": 31, "EU": 19, "DRCongo": 13} } },
  gabon: { name:"Gabon", country:"Gabon", capital:[0.39, 9.45], view:{lat:-0.8,lng:11.6,altitude:1.2}, flag:'ga', highlight:false, question:"Status: Gabon", values:{ total:{"France": 45, "China": 30, "EU": 25}, military:{"France": 63, "China": 30, "EU": 7}, economy:{"France": 39, "China": 33, "EU": 28}, diplomacy:{"France": 44, "EU": 30, "China": 26} } },
  equatorialguinea: { name:"Equatorial Guinea", country:"Eq. Guinea", capital:[3.75, 8.78], view:{lat:1.5,lng:10.3,altitude:1.05}, flag:'gq', highlight:false, question:"Status: Equatorial Guinea", values:{ total:{"Spain": 35, "China": 35, "France": 15, "USA": 15}, military:{"Spain": 34, "China": 29, "USA": 20, "France": 17}, economy:{"China": 41, "Spain": 32, "France": 14, "USA": 13}, diplomacy:{"Spain": 36, "China": 33, "France": 16, "USA": 15} } },
  angola: { name:"Angola", country:"Angola", capital:[-8.84, 13.23], view:{lat:-12.5,lng:17.9,altitude:1.4}, flag:'ao', highlight:false, question:"Status: Angola", values:{ total:{"China": 40, "USA": 25, "EU": 20, "SouthAfrica": 15}, military:{"USA": 38, "China": 36, "SouthAfrica": 21, "EU": 5}, economy:{"China": 45, "EU": 23, "USA": 21, "SouthAfrica": 11}, diplomacy:{"China": 37, "USA": 25, "EU": 25, "SouthAfrica": 13} } },
  zambia: { name:"Zambia", country:"Zambia", capital:[-15.42, 28.28], view:{lat:-13.1,lng:27.8,altitude:1.3}, flag:'zm', highlight:false, question:"Status: Zambia", values:{ total:{"China": 40, "SouthAfrica": 30, "DRCongo": 15, "USA": 15}, military:{"SouthAfrica": 34, "China": 30, "USA": 19, "DRCongo": 17}, economy:{"China": 50, "SouthAfrica": 24, "USA": 14, "DRCongo": 12}, diplomacy:{"China": 41, "SouthAfrica": 29, "USA": 16, "DRCongo": 14} } },
  zimbabwe: { name:"Zimbabwe", country:"Zimbabwe", capital:[-17.83, 31.05], view:{lat:-19.0,lng:29.9,altitude:1.25}, flag:'zw', highlight:false, question:"Status: Zimbabwe", values:{ total:{"SouthAfrica": 45, "China": 30, "USA": 15, "UK": 10}, military:{"SouthAfrica": 50, "China": 22, "USA": 18, "UK": 10}, economy:{"China": 38, "SouthAfrica": 37, "USA": 15, "UK": 10}, diplomacy:{"SouthAfrica": 43, "China": 30, "USA": 16, "UK": 11} } },
  botswana: { name:"Botswana", country:"Botswana", capital:[-24.63, 25.92], view:{lat:-22.2,lng:24.7,altitude:1.25}, flag:'bw', highlight:false, question:"Status: Botswana", values:{ total:{"SouthAfrica": 65, "China": 20, "EU": 15}, military:{"SouthAfrica": 81, "China": 16, "EU": 3}, economy:{"SouthAfrica": 54, "China": 26, "EU": 20}, diplomacy:{"SouthAfrica": 60, "China": 20, "EU": 20} } },
  namibia: { name:"Namibia", country:"Namibia", capital:[-22.56, 17.07], view:{lat:-22.9,lng:17.1,altitude:1.35}, flag:'na', highlight:false, question:"Status: Namibia", values:{ total:{"SouthAfrica": 50, "China": 25, "Germany": 15, "EU": 10}, military:{"SouthAfrica": 63, "China": 21, "Germany": 14, "EU": 2}, economy:{"SouthAfrica": 40, "China": 31, "Germany": 16, "EU": 13}, diplomacy:{"SouthAfrica": 46, "China": 24, "Germany": 17, "EU": 13} } },
  southafrica: { name:"South Africa", country:"South Africa", capital:[-25.75, 28.19], view:{lat:-29.0,lng:25.0,altitude:1.45}, flag:'za', highlight:false, question:"Status: South Africa", values:{ total:{"China": 35, "USA": 30, "EU": 25, "Russia": 10}, military:{"USA": 46, "China": 32, "Russia": 16, "EU": 6}, economy:{"China": 39, "EU": 29, "USA": 26, "Russia": 6}, diplomacy:{"China": 32, "EU": 31, "USA": 28, "Russia": 9} } },
  lesotho: { name:"Lesotho", country:"Lesotho", capital:[-29.31, 27.48], view:{lat:-29.6,lng:28.2,altitude:1.05}, flag:'ls', highlight:false, question:"Status: Lesotho", values:{ total:{"SouthAfrica": 85, "EU": 15}, military:{"SouthAfrica": 97, "EU": 3}, economy:{"SouthAfrica": 78, "EU": 22}, diplomacy:{"SouthAfrica": 80, "EU": 20} } },
  eswatini: { name:"Eswatini", country:"eSwatini", capital:[-26.31, 31.14], view:{lat:-26.5,lng:31.5,altitude:1.0}, flag:'sz', highlight:false, question:"Status: Eswatini", values:{ total:{"SouthAfrica": 80, "EU": 20}, military:{"SouthAfrica": 96, "EU": 4}, economy:{"SouthAfrica": 72, "EU": 28}, diplomacy:{"SouthAfrica": 74, "EU": 26} } },
  mozambique: { name:"Mozambique", country:"Mozambique", capital:[-25.97, 32.57], view:{lat:-17.3,lng:35.5,altitude:1.4}, flag:'mz', highlight:false, question:"Status: Mozambique", values:{ total:{"SouthAfrica": 40, "China": 30, "Rwanda": 15, "EU": 15}, military:{"SouthAfrica": 52, "China": 25, "Rwanda": 20, "EU": 3}, economy:{"China": 37, "SouthAfrica": 32, "EU": 19, "Rwanda": 12}, diplomacy:{"SouthAfrica": 37, "China": 29, "EU": 20, "Rwanda": 14} } },
  malawi: { name:"Malawi", country:"Malawi", capital:[-13.96, 33.79], view:{lat:-13.3,lng:34.3,altitude:1.15}, flag:'mw', highlight:false, question:"Status: Malawi", values:{ total:{"SouthAfrica": 35, "Tanzania": 25, "China": 20, "EU": 20}, military:{"SouthAfrica": 46, "Tanzania": 33, "China": 17, "EU": 4}, economy:{"SouthAfrica": 29, "EU": 26, "China": 25, "Tanzania": 20}, diplomacy:{"SouthAfrica": 32, "EU": 26, "Tanzania": 23, "China": 19} } },
  tanzania: { name:"Tanzania", country:"Tanzania", capital:[-6.16, 35.75], view:{lat:-6.4,lng:35.0,altitude:1.35}, flag:'tz', highlight:false, question:"Status: Tanzania", values:{ total:{"Kenya": 30, "China": 30, "EU": 25, "Uganda": 15}, military:{"Kenya": 44, "China": 28, "Uganda": 22, "EU": 6}, economy:{"China": 35, "EU": 30, "Kenya": 23, "Uganda": 12}, diplomacy:{"EU": 32, "China": 28, "Kenya": 27, "Uganda": 13} } },
  kenya: { name:"Kenya", country:"Kenya", capital:[-1.29, 36.82], view:{lat:0.5,lng:37.9,altitude:1.3}, flag:'ke', highlight:false, question:"Status: Kenya", values:{ total:{"Somalia": 30, "Ethiopia": 25, "USA": 25, "China": 20}, military:{"Somalia": 31, "USA": 29, "Ethiopia": 26, "China": 14}, economy:{"China": 27, "Somalia": 26, "USA": 25, "Ethiopia": 22}, diplomacy:{"Somalia": 29, "USA": 27, "Ethiopia": 24, "China": 20} } },
  uganda: { name:"Uganda", country:"Uganda", capital:[0.35, 32.58], view:{lat:1.4,lng:32.4,altitude:1.2}, flag:'ug', highlight:false, question:"Status: Uganda", values:{ total:{"Rwanda": 35, "DRCongo": 30, "Kenya": 20, "USA": 15}, military:{"Rwanda": 34, "DRCongo": 30, "Kenya": 20, "USA": 16}, economy:{"Rwanda": 34, "DRCongo": 29, "Kenya": 20, "USA": 17}, diplomacy:{"Rwanda": 34, "DRCongo": 30, "Kenya": 20, "USA": 16} } },
  rwanda: { name:"Rwanda", country:"Rwanda", capital:[-1.94, 30.06], view:{lat:-2.0,lng:30.0,altitude:1.05}, flag:'rw', highlight:false, question:"Status: Rwanda", values:{ total:{"DRCongo": 45, "Uganda": 25, "USA": 15, "EU": 15}, military:{"DRCongo": 51, "Uganda": 28, "USA": 18, "EU": 3}, economy:{"DRCongo": 41, "Uganda": 22, "EU": 21, "USA": 16}, diplomacy:{"DRCongo": 42, "Uganda": 23, "EU": 20, "USA": 15} } },
  burundi: { name:"Burundi", country:"Burundi", capital:[-3.38, 29.36], view:{lat:-3.4,lng:29.9,altitude:1.05}, flag:'bi', highlight:false, question:"Status: Burundi", values:{ total:{"Rwanda": 45, "DRCongo": 30, "Tanzania": 25}, military:{"Rwanda": 45, "DRCongo": 30, "Tanzania": 25}, economy:{"Rwanda": 45, "DRCongo": 30, "Tanzania": 25}, diplomacy:{"Rwanda": 45, "DRCongo": 30, "Tanzania": 25} } },
  eritrea: { name:"Eritrea", country:"Eritrea", capital:[15.32, 38.93], view:{lat:15.2,lng:39.8,altitude:1.15}, flag:'er', highlight:false, question:"Status: Eritrea", values:{ total:{"Ethiopia": 60, "Sudan": 20, "UAE": 20}, military:{"Ethiopia": 60, "Sudan": 20, "UAE": 20}, economy:{"Ethiopia": 60, "Sudan": 20, "UAE": 20}, diplomacy:{"Ethiopia": 60, "Sudan": 20, "UAE": 20} } },
  djibouti: { name:"Djibouti", country:"Djibouti", capital:[11.59, 43.15], view:{lat:11.8,lng:42.6,altitude:1.05}, flag:'dj', highlight:false, question:"Status: Djibouti", values:{ total:{"Ethiopia": 35, "China": 25, "USA": 25, "France": 15}, military:{"Ethiopia": 38, "USA": 29, "China": 18, "France": 15}, economy:{"China": 32, "Ethiopia": 29, "USA": 24, "France": 15}, diplomacy:{"Ethiopia": 33, "USA": 26, "China": 25, "France": 16} } },
  somaliland: { name:"Somaliland", country:"Somaliland", capital:[9.56, 44.07], view:{lat:9.7,lng:45.0,altitude:1.1}, flag:'so', highlight:false, question:"Status: Somaliland", values:{ total:{"Somalia": 35, "Ethiopia": 30, "UAE": 20, "UK": 15}, military:{"Somalia": 36, "Ethiopia": 31, "UAE": 20, "UK": 13}, economy:{"Somalia": 34, "Ethiopia": 29, "UAE": 19, "UK": 18}, diplomacy:{"Somalia": 34, "Ethiopia": 29, "UAE": 20, "UK": 17} } },
  southsudan: { name:"South Sudan", country:"S. Sudan", capital:[4.86, 31.57], view:{lat:7.9,lng:30.0,altitude:1.25}, flag:'ss', highlight:false, question:"Status: South Sudan", values:{ total:{"Sudan": 50, "Uganda": 30, "Ethiopia": 20}, military:{"Sudan": 50, "Uganda": 30, "Ethiopia": 20}, economy:{"Sudan": 50, "Uganda": 30, "Ethiopia": 20}, diplomacy:{"Sudan": 50, "Uganda": 30, "Ethiopia": 20} } },
  chad: { name:"Chad", country:"Chad", capital:[12.13, 15.06], view:{lat:15.5,lng:18.7,altitude:1.4}, flag:'td', highlight:false, question:"Status: Chad", values:{ total:{"Sudan": 35, "Libya": 25, "France": 20, "Russia": 20}, military:{"Sudan": 34, "Libya": 25, "Russia": 23, "France": 18}, economy:{"Sudan": 34, "Libya": 25, "France": 24, "Russia": 17}, diplomacy:{"Sudan": 34, "Libya": 24, "France": 22, "Russia": 20} } },
  madagascar: { name:"Madagascar", country:"Madagascar", capital:[-18.91, 47.54], view:{lat:-19.0,lng:47.0,altitude:1.35}, flag:'mg', highlight:false, question:"Status: Madagascar", values:{ total:{"France": 40, "China": 30, "SouthAfrica": 15, "EU": 15}, military:{"France": 50, "China": 27, "SouthAfrica": 20, "EU": 3}, economy:{"France": 36, "China": 35, "EU": 18, "SouthAfrica": 11}, diplomacy:{"France": 40, "China": 28, "EU": 19, "SouthAfrica": 13} } },
  kazakhstan: { name:"Kazakhstan", country:"Kazakhstan", capital:[51.13, 71.43], view:{lat:48.2,lng:67.0,altitude:1.6}, flag:'kz', highlight:false, question:"Status: Kazakhstan", values:{ total:{"Russia": 50, "China": 35, "USA": 15}, military:{"Russia": 60, "China": 23, "USA": 17}, economy:{"China": 47, "Russia": 37, "USA": 16}, diplomacy:{"Russia": 49, "China": 35, "USA": 16} } },
  uzbekistan: { name:"Uzbekistan", country:"Uzbekistan", capital:[41.31, 69.24], view:{lat:41.4,lng:64.6,altitude:1.4}, flag:'uz', highlight:false, question:"Status: Uzbekistan", values:{ total:{"Russia": 45, "China": 30, "Afghanistan": 15, "USA": 10}, military:{"Russia": 54, "China": 20, "Afghanistan": 15, "USA": 11}, economy:{"China": 42, "Russia": 34, "Afghanistan": 14, "USA": 10}, diplomacy:{"Russia": 45, "China": 30, "Afghanistan": 14, "USA": 11} } },
  turkmenistan: { name:"Turkmenistan", country:"Turkmenistan", capital:[37.95, 58.38], view:{lat:39.1,lng:59.4,altitude:1.35}, flag:'tm', highlight:false, question:"Status: Turkmenistan", values:{ total:{"Russia": 40, "China": 35, "Iran": 25}, military:{"Russia": 50, "Iran": 26, "China": 24}, economy:{"China": 48, "Russia": 30, "Iran": 22}, diplomacy:{"Russia": 41, "China": 35, "Iran": 24} } },
  kyrgyzstan: { name:"Kyrgyzstan", country:"Kyrgyzstan", capital:[42.87, 74.59], view:{lat:41.2,lng:74.8,altitude:1.2}, flag:'kg', highlight:false, question:"Status: Kyrgyzstan", values:{ total:{"Russia": 50, "China": 35, "Kazakhstan": 15}, military:{"Russia": 61, "China": 24, "Kazakhstan": 15}, economy:{"China": 48, "Russia": 38, "Kazakhstan": 14}, diplomacy:{"Russia": 51, "China": 35, "Kazakhstan": 14} } },
  tajikistan: { name:"Tajikistan", country:"Tajikistan", capital:[38.56, 68.79], view:{lat:38.9,lng:71.3,altitude:1.2}, flag:'tj', highlight:false, question:"Status: Tajikistan", values:{ total:{"Russia": 45, "Afghanistan": 25, "China": 20, "Uzbekistan": 10}, military:{"Russia": 52, "Afghanistan": 25, "China": 13, "Uzbekistan": 10}, economy:{"Russia": 37, "China": 29, "Afghanistan": 24, "Uzbekistan": 10}, diplomacy:{"Russia": 46, "Afghanistan": 24, "China": 20, "Uzbekistan": 10} } },
  mongolia: { name:"Mongolia", country:"Mongolia", capital:[47.92, 106.92], view:{lat:46.9,lng:103.8,altitude:1.45}, flag:'mn', highlight:false, question:"Status: Mongolia", values:{ total:{"China": 60, "Russia": 40}, military:{"Russia": 55, "China": 45}, economy:{"China": 73, "Russia": 27}, diplomacy:{"China": 60, "Russia": 40} } },
  nepal: { name:"Nepal", country:"Nepal", capital:[27.71, 85.32], view:{lat:28.4,lng:84.1,altitude:1.15}, flag:'np', highlight:false, question:"Status: Nepal", values:{ total:{"India": 65, "China": 35}, military:{"India": 74, "China": 26}, economy:{"India": 55, "China": 45}, diplomacy:{"India": 64, "China": 36} } },
  bhutan: { name:"Bhutan", country:"Bhutan", capital:[27.47, 89.59], view:{lat:27.5,lng:90.4,altitude:1.05}, flag:'bt', highlight:false, question:"Status: Bhutan", values:{ total:{"India": 70, "China": 30}, military:{"India": 78, "China": 22}, economy:{"India": 60, "China": 40}, diplomacy:{"India": 69, "China": 31} } },
  bangladesh: { name:"Bangladesh", country:"Bangladesh", capital:[23.81, 90.41], view:{lat:23.7,lng:90.4,altitude:1.2}, flag:'bd', highlight:false, question:"Status: Bangladesh", values:{ total:{"India": 55, "China": 30, "Myanmar": 15}, military:{"India": 61, "China": 22, "Myanmar": 17}, economy:{"India": 47, "China": 40, "Myanmar": 13}, diplomacy:{"India": 54, "China": 31, "Myanmar": 15} } },
  srilanka: { name:"Sri Lanka", country:"Sri Lanka", capital:[6.89, 79.92], view:{lat:7.9,lng:80.7,altitude:1.15}, flag:'lk', highlight:false, question:"Status: Sri Lanka", values:{ total:{"India": 55, "China": 30, "USA": 15}, military:{"India": 60, "China": 22, "USA": 18}, economy:{"India": 46, "China": 39, "USA": 15}, diplomacy:{"India": 53, "China": 31, "USA": 16} } },
  thailand: { name:"Thailand", country:"Thailand", capital:[13.76, 100.5], view:{lat:15.9,lng:101.0,altitude:1.3}, flag:'th', highlight:false, question:"Status: Thailand", values:{ total:{"China": 40, "USA": 30, "Myanmar": 15, "Cambodia": 15}, military:{"USA": 37, "China": 29, "Myanmar": 17, "Cambodia": 17}, economy:{"China": 48, "USA": 28, "Myanmar": 12, "Cambodia": 12}, diplomacy:{"China": 40, "USA": 32, "Myanmar": 14, "Cambodia": 14} } },
  vietnam: { name:"Vietnam", country:"Vietnam", capital:[21.03, 105.85], view:{lat:16.2,lng:107.8,altitude:1.35}, flag:'vn', highlight:false, question:"Status: Vietnam", values:{ total:{"China": 60, "USA": 30, "Japan": 10}, military:{"China": 48, "USA": 40, "Japan": 12}, economy:{"China": 67, "USA": 26, "Japan": 7}, diplomacy:{"China": 59, "USA": 31, "Japan": 10} } },
  cambodia: { name:"Cambodia", country:"Cambodia", capital:[11.54, 104.92], view:{lat:12.6,lng:105.0,altitude:1.15}, flag:'kh', highlight:false, question:"Status: Cambodia", values:{ total:{"China": 50, "Thailand": 25, "Vietnam": 15, "USA": 10}, military:{"China": 39, "Thailand": 30, "Vietnam": 18, "USA": 13}, economy:{"China": 60, "Thailand": 19, "Vietnam": 12, "USA": 9}, diplomacy:{"China": 51, "Thailand": 24, "Vietnam": 14, "USA": 11} } },
  laos: { name:"Laos", country:"Laos", capital:[17.97, 102.6], view:{lat:19.9,lng:102.5,altitude:1.2}, flag:'la', highlight:false, question:"Status: Laos", values:{ total:{"China": 50, "Thailand": 30, "Vietnam": 20}, military:{"China": 40, "Thailand": 36, "Vietnam": 24}, economy:{"China": 60, "Thailand": 24, "Vietnam": 16}, diplomacy:{"China": 51, "Thailand": 29, "Vietnam": 20} } },
  malaysia: { name:"Malaysia", country:"Malaysia", capital:[3.14, 101.69], view:{lat:4.2,lng:102.2,altitude:1.3}, flag:'my', highlight:false, question:"Status: Malaysia", values:{ total:{"China": 45, "USA": 30, "Indonesia": 15, "Japan": 10}, military:{"USA": 38, "China": 34, "Indonesia": 17, "Japan": 11}, economy:{"China": 53, "USA": 27, "Indonesia": 12, "Japan": 8}, diplomacy:{"China": 45, "USA": 31, "Indonesia": 14, "Japan": 10} } },
  brunei: { name:"Brunei", country:"Brunei", capital:[4.89, 114.94], view:{lat:4.7,lng:115.0,altitude:1.0}, flag:'bn', highlight:false, question:"Status: Brunei", values:{ total:{"China": 40, "Malaysia": 35, "USA": 25}, military:{"Malaysia": 40, "USA": 31, "China": 29}, economy:{"China": 49, "Malaysia": 28, "USA": 23}, diplomacy:{"China": 40, "Malaysia": 34, "USA": 26} } },
  indonesia: { name:"Indonesia", country:"Indonesia", capital:[-6.21, 106.85], view:{lat:-2.2,lng:118.0,altitude:1.55}, flag:'id', highlight:false, question:"Status: Indonesia", values:{ total:{"China": 45, "USA": 35, "Australia": 20}, military:{"USA": 43, "China": 34, "Australia": 23}, economy:{"China": 53, "USA": 31, "Australia": 16}, diplomacy:{"China": 45, "USA": 36, "Australia": 19} } },
  timorleste: { name:"Timor-Leste", country:"Timor-Leste", capital:[-8.56, 125.57], view:{lat:-8.8,lng:126.0,altitude:1.05}, flag:'tl', highlight:false, question:"Status: Timor-Leste", values:{ total:{"Australia": 50, "Indonesia": 35, "China": 15}, military:{"Australia": 53, "Indonesia": 37, "China": 10}, economy:{"Australia": 46, "Indonesia": 33, "China": 21}, diplomacy:{"Australia": 49, "Indonesia": 35, "China": 16} } },
  papuanewguinea: { name:"Papua New Guinea", country:"Papua New Guinea", capital:[-9.44, 147.18], view:{lat:-6.3,lng:147.0,altitude:1.3}, flag:'pg', highlight:false, question:"Status: Papua New Guinea", values:{ total:{"Australia": 55, "China": 30, "Indonesia": 15}, military:{"Australia": 61, "China": 22, "Indonesia": 17}, economy:{"Australia": 47, "China": 40, "Indonesia": 13}, diplomacy:{"Australia": 54, "China": 31, "Indonesia": 15} } },
  fiji: { name:"Fiji", country:"Fiji", capital:[-18.12, 178.44], view:{lat:-17.8,lng:178.1,altitude:1.1}, flag:'fj', highlight:false, question:"Status: Fiji", values:{ total:{"Australia": 45, "NewZealand": 25, "China": 20, "USA": 10}, military:{"Australia": 48, "NewZealand": 27, "China": 14, "USA": 11}, economy:{"Australia": 40, "China": 27, "NewZealand": 22, "USA": 11}, diplomacy:{"Australia": 44, "NewZealand": 24, "China": 21, "USA": 11} } },
  solomonislands: { name:"Solomon Islands", country:"Solomon Is.", capital:[-9.43, 159.95], view:{lat:-9.6,lng:160.2,altitude:1.1}, flag:'sb', highlight:false, question:"Status: Solomon Islands", values:{ total:{"China": 45, "Australia": 40, "USA": 15}, military:{"Australia": 47, "China": 34, "USA": 19}, economy:{"China": 54, "Australia": 32, "USA": 14}, diplomacy:{"China": 46, "Australia": 38, "USA": 16} } },
  vanuatu: { name:"Vanuatu", country:"Vanuatu", capital:[-17.74, 168.31], view:{lat:-15.4,lng:167.0,altitude:1.1}, flag:'vu', highlight:false, question:"Status: Vanuatu", values:{ total:{"Australia": 50, "China": 30, "France": 20}, military:{"Australia": 57, "China": 22, "France": 21}, economy:{"Australia": 42, "China": 38, "France": 20}, diplomacy:{"Australia": 48, "China": 30, "France": 22} } },
  newcaledonia: { name:"New Caledonia", country:"New Caledonia", capital:[-22.27, 166.46], view:{lat:-21.5,lng:165.6,altitude:1.1}, flag:'nc', highlight:false, question:"Status: New Caledonia", values:{ total:{"France": 70, "Australia": 15, "China": 15}, military:{"France": 72, "Australia": 17, "China": 11}, economy:{"France": 69, "China": 19, "Australia": 12}, diplomacy:{"France": 73, "China": 14, "Australia": 13} } },
  newzealand: { name:"New Zealand", country:"New Zealand", capital:[-41.29, 174.78], view:{lat:-41.8,lng:172.8,altitude:1.4}, flag:'nz', highlight:false, question:"Status: New Zealand", values:{ total:{"Australia": 40, "USA": 35, "China": 25}, military:{"Australia": 43, "USA": 40, "China": 17}, economy:{"Australia": 34, "USA": 34, "China": 32}, diplomacy:{"Australia": 38, "USA": 37, "China": 25} } },
  australia: { name:"Australia", country:"Australia", capital:[-35.28, 149.13], view:{lat:-25.3,lng:133.8,altitude:1.6}, flag:'au', highlight:false, question:"Status: Australia", values:{ total:{"China": 45, "USA": 40, "Indonesia": 15}, military:{"USA": 50, "China": 33, "Indonesia": 17}, economy:{"China": 53, "USA": 36, "Indonesia": 11}, diplomacy:{"China": 44, "USA": 42, "Indonesia": 14} } },
  brazil: { name:"Brazil", country:"Brazil", capital:[-15.79, -47.88], view:{lat:-14.2,lng:-51.9,altitude:1.65}, flag:'br', highlight:false, question:"Status: Brazil", values:{ total:{"USA": 40, "China": 35, "EU": 15, "Argentina": 10}, military:{"USA": 55, "China": 29, "Argentina": 13, "EU": 3}, economy:{"China": 40, "USA": 35, "EU": 18, "Argentina": 7}, diplomacy:{"USA": 39, "China": 33, "EU": 19, "Argentina": 9} } },
  argentina: { name:"Argentina", country:"Argentina", capital:[-34.6, -58.38], view:{lat:-38.4,lng:-63.6,altitude:1.55}, flag:'ar', highlight:false, question:"Status: Argentina", values:{ total:{"USA": 40, "China": 30, "Brazil": 20, "UK": 10}, military:{"USA": 47, "Brazil": 22, "China": 21, "UK": 10}, economy:{"USA": 37, "China": 37, "Brazil": 16, "UK": 10}, diplomacy:{"USA": 41, "China": 29, "Brazil": 19, "UK": 11} } },
  chile: { name:"Chile", country:"Chile", capital:[-33.45, -70.67], view:{lat:-31.8,lng:-70.7,altitude:1.5}, flag:'cl', highlight:false, question:"Status: Chile", values:{ total:{"USA": 35, "China": 35, "Argentina": 15, "Peru": 15}, military:{"USA": 42, "China": 25, "Argentina": 17, "Peru": 16}, economy:{"China": 43, "USA": 33, "Argentina": 12, "Peru": 12}, diplomacy:{"USA": 37, "China": 35, "Argentina": 14, "Peru": 14} } },
  peru: { name:"Peru", country:"Peru", capital:[-12.05, -77.04], view:{lat:-9.2,lng:-75.0,altitude:1.4}, flag:'pe', highlight:false, question:"Status: Peru", values:{ total:{"USA": 40, "China": 35, "Chile": 25}, military:{"USA": 48, "Chile": 27, "China": 25}, economy:{"China": 43, "USA": 37, "Chile": 20}, diplomacy:{"USA": 42, "China": 35, "Chile": 23} } },
  bolivia: { name:"Bolivia", country:"Bolivia", capital:[-16.5, -68.15], view:{lat:-17.1,lng:-64.9,altitude:1.35}, flag:'bo', highlight:false, question:"Status: Bolivia", values:{ total:{"Brazil": 35, "Chile": 25, "USA": 20, "China": 20}, military:{"Brazil": 37, "Chile": 26, "USA": 23, "China": 14}, economy:{"Brazil": 31, "China": 27, "Chile": 22, "USA": 20}, diplomacy:{"Brazil": 34, "Chile": 24, "USA": 22, "China": 20} } },
  paraguay: { name:"Paraguay", country:"Paraguay", capital:[-25.26, -57.58], view:{lat:-23.4,lng:-58.4,altitude:1.25}, flag:'py', highlight:false, question:"Status: Paraguay", values:{ total:{"Brazil": 50, "Argentina": 30, "China": 10, "USA": 10}, military:{"Brazil": 51, "Argentina": 31, "USA": 11, "China": 7}, economy:{"Brazil": 47, "Argentina": 28, "China": 14, "USA": 11}, diplomacy:{"Brazil": 49, "Argentina": 30, "USA": 11, "China": 10} } },
  uruguay: { name:"Uruguay", country:"Uruguay", capital:[-34.9, -56.16], view:{lat:-32.5,lng:-55.8,altitude:1.2}, flag:'uy', highlight:false, question:"Status: Uruguay", values:{ total:{"Brazil": 40, "Argentina": 35, "China": 15, "USA": 10}, military:{"Brazil": 42, "Argentina": 37, "USA": 11, "China": 10}, economy:{"Brazil": 36, "Argentina": 32, "China": 21, "USA": 11}, diplomacy:{"Brazil": 39, "Argentina": 34, "China": 16, "USA": 11} } },
  ecuador: { name:"Ecuador", country:"Ecuador", capital:[-0.18, -78.47], view:{lat:-1.8,lng:-78.2,altitude:1.2}, flag:'ec', highlight:false, question:"Status: Ecuador", values:{ total:{"USA": 45, "China": 30, "Colombia": 15, "Peru": 10}, military:{"USA": 52, "China": 21, "Colombia": 16, "Peru": 11}, economy:{"USA": 43, "China": 37, "Colombia": 12, "Peru": 8}, diplomacy:{"USA": 47, "China": 30, "Colombia": 14, "Peru": 9} } },
  colombia: { name:"Colombia", country:"Colombia", capital:[4.71, -74.07], view:{lat:4.6,lng:-74.1,altitude:1.35}, flag:'co', highlight:false, question:"Status: Colombia", values:{ total:{"USA": 55, "Venezuela": 30, "China": 15}, military:{"USA": 60, "Venezuela": 30, "China": 10}, economy:{"USA": 54, "Venezuela": 26, "China": 20}, diplomacy:{"USA": 57, "Venezuela": 28, "China": 15} } },
  guyana: { name:"Guyana", country:"Guyana", capital:[6.8, -58.16], view:{lat:5.0,lng:-59.0,altitude:1.15}, flag:'gy', highlight:false, question:"Status: Guyana", values:{ total:{"Venezuela": 45, "USA": 35, "Brazil": 10, "China": 10}, military:{"Venezuela": 45, "USA": 38, "Brazil": 10, "China": 7}, economy:{"Venezuela": 41, "USA": 36, "China": 14, "Brazil": 9}, diplomacy:{"Venezuela": 43, "USA": 37, "Brazil": 10, "China": 10} } },
  suriname: { name:"Suriname", country:"Suriname", capital:[5.85, -55.2], view:{lat:4.0,lng:-56.0,altitude:1.1}, flag:'sr', highlight:false, question:"Status: Suriname", values:{ total:{"Netherlands": 40, "Brazil": 25, "China": 20, "USA": 15}, military:{"Netherlands": 37, "Brazil": 29, "USA": 19, "China": 15}, economy:{"Netherlands": 42, "China": 24, "Brazil": 20, "USA": 14}, diplomacy:{"Netherlands": 43, "Brazil": 23, "China": 19, "USA": 15} } },
  falklandislands: { name:"Falkland Islands", country:"Falkland Is.", capital:[-51.7, -57.85], view:{lat:-51.7,lng:-58.5,altitude:1.1}, flag:'fk', highlight:false, question:"Status: Falkland Islands", values:{ total:{"UK": 55, "Argentina": 45}, military:{"UK": 52, "Argentina": 48}, economy:{"UK": 60, "Argentina": 40}, diplomacy:{"UK": 59, "Argentina": 41} } },
  puertorico: { name:"Puerto Rico", country:"Puerto Rico", capital:[18.47, -66.11], view:{lat:18.2,lng:-66.5,altitude:1.05}, flag:'pr', highlight:false, question:"Status: Puerto Rico", values:{ total:{"USA": 88, "Spain": 12}, military:{"USA": 91, "Spain": 9}, economy:{"USA": 88, "Spain": 12}, diplomacy:{"USA": 88, "Spain": 12} } },
  haiti: { name:"Haiti", country:"Haiti", capital:[18.54, -72.34], view:{lat:19.0,lng:-72.4,altitude:1.1}, flag:'ht', highlight:false, question:"Status: Haiti", values:{ total:{"USA": 55, "DominicanRep": 30, "France": 15}, military:{"USA": 58, "DominicanRep": 29, "France": 13}, economy:{"USA": 57, "DominicanRep": 27, "France": 16}, diplomacy:{"USA": 56, "DominicanRep": 28, "France": 16} } },
  dominicanrepublic: { name:"Dominican Republic", country:"Dominican Rep.", capital:[18.49, -69.93], view:{lat:18.7,lng:-70.2,altitude:1.1}, flag:'do', highlight:false, question:"Status: Dominican Republic", values:{ total:{"USA": 65, "Haiti": 20, "EU": 15}, military:{"USA": 76, "Haiti": 21, "EU": 3}, economy:{"USA": 63, "EU": 20, "Haiti": 17}, diplomacy:{"USA": 63, "EU": 19, "Haiti": 18} } },
  jamaica: { name:"Jamaica", country:"Jamaica", capital:[17.99, -76.79], view:{lat:18.1,lng:-77.3,altitude:1.05}, flag:'jm', highlight:false, question:"Status: Jamaica", values:{ total:{"USA": 60, "China": 25, "UK": 15}, military:{"USA": 69, "China": 17, "UK": 14}, economy:{"USA": 55, "China": 30, "UK": 15}, diplomacy:{"USA": 60, "China": 24, "UK": 16} } },
  bahamas: { name:"Bahamas", country:"Bahamas", capital:[25.04, -77.35], view:{lat:24.2,lng:-78.0,altitude:1.1}, flag:'bs', highlight:false, question:"Status: Bahamas", values:{ total:{"USA": 75, "China": 15, "UK": 10}, military:{"USA": 81, "China": 10, "UK": 9}, economy:{"USA": 71, "China": 19, "UK": 10}, diplomacy:{"USA": 75, "China": 14, "UK": 11} } },
  trinidadandtobago: { name:"Trinidad and Tobago", country:"Trinidad and Tobago", capital:[10.65, -61.52], view:{lat:10.4,lng:-61.3,altitude:1.0}, flag:'tt', highlight:false, question:"Status: Trinidad and Tobago", values:{ total:{"Venezuela": 45, "USA": 40, "China": 15}, military:{"Venezuela": 46, "USA": 44, "China": 10}, economy:{"USA": 41, "Venezuela": 39, "China": 20}, diplomacy:{"Venezuela": 43, "USA": 42, "China": 15} } },
  belize: { name:"Belize", country:"Belize", capital:[17.25, -88.77], view:{lat:17.2,lng:-88.7,altitude:1.05}, flag:'bz', highlight:false, question:"Status: Belize", values:{ total:{"Guatemala": 40, "USA": 35, "Mexico": 15, "UK": 10}, military:{"Guatemala": 39, "USA": 37, "Mexico": 15, "UK": 9}, economy:{"USA": 38, "Guatemala": 37, "Mexico": 14, "UK": 11}, diplomacy:{"Guatemala": 38, "USA": 37, "Mexico": 14, "UK": 11} } },
  guatemala: { name:"Guatemala", country:"Guatemala", capital:[14.63, -90.55], view:{lat:15.5,lng:-90.3,altitude:1.15}, flag:'gt', highlight:false, question:"Status: Guatemala", values:{ total:{"USA": 60, "Mexico": 25, "China": 15}, military:{"USA": 65, "Mexico": 25, "China": 10}, economy:{"USA": 59, "Mexico": 21, "China": 20}, diplomacy:{"USA": 62, "Mexico": 23, "China": 15} } },
  honduras: { name:"Honduras", country:"Honduras", capital:[14.08, -87.22], view:{lat:15.2,lng:-86.6,altitude:1.15}, flag:'hn', highlight:false, question:"Status: Honduras", values:{ total:{"USA": 65, "Nicaragua": 20, "China": 15}, military:{"USA": 70, "Nicaragua": 20, "China": 10}, economy:{"USA": 64, "China": 19, "Nicaragua": 17}, diplomacy:{"USA": 67, "Nicaragua": 18, "China": 15} } },
  elsalvador: { name:"El Salvador", country:"El Salvador", capital:[13.69, -89.22], view:{lat:13.8,lng:-88.9,altitude:1.05}, flag:'sv', highlight:false, question:"Status: El Salvador", values:{ total:{"USA": 70, "China": 15, "Nicaragua": 15}, military:{"USA": 75, "Nicaragua": 15, "China": 10}, economy:{"USA": 68, "China": 19, "Nicaragua": 13}, diplomacy:{"USA": 71, "China": 15, "Nicaragua": 14} } },
  nicaragua: { name:"Nicaragua", country:"Nicaragua", capital:[12.11, -86.24], view:{lat:12.9,lng:-85.0,altitude:1.15}, flag:'ni', highlight:false, question:"Status: Nicaragua", values:{ total:{"USA": 55, "Russia": 20, "China": 15, "CostaRica": 10}, military:{"USA": 58, "Russia": 23, "CostaRica": 10, "China": 9}, economy:{"USA": 56, "China": 20, "Russia": 15, "CostaRica": 9}, diplomacy:{"USA": 56, "Russia": 20, "China": 15, "CostaRica": 9} } },
  costarica: { name:"Costa Rica", country:"Costa Rica", capital:[9.93, -84.09], view:{lat:9.7,lng:-84.0,altitude:1.1}, flag:'cr', highlight:false, question:"Status: Costa Rica", values:{ total:{"USA": 65, "Nicaragua": 20, "China": 15}, military:{"USA": 70, "Nicaragua": 20, "China": 10}, economy:{"USA": 64, "China": 19, "Nicaragua": 17}, diplomacy:{"USA": 67, "Nicaragua": 18, "China": 15} } },
  frenchsouthernlands: { name:"French Southern Lands", country:"Fr. S. Antarctic Lands", capital:[-49.35, 69.17], view:{lat:-49.3,lng:69.2,altitude:1.2}, flag:'tf', highlight:false, question:"Status: French Southern Lands", values:{ total:{"France": 75, "Australia": 15, "China": 10}, military:{"France": 76, "Australia": 17, "China": 7}, economy:{"France": 75, "China": 13, "Australia": 12}, diplomacy:{"France": 77, "Australia": 13, "China": 10} } },
};

const EU_COUNTRIES = new Set(['Austria','Belgium','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Netherlands','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden']);
const NATO_COUNTRIES = new Set(['Albania','Belgium','Bulgaria','Canada','Croatia','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Iceland','Italy','Latvia','Lithuania','Luxembourg','Montenegro','Netherlands','North Macedonia','Macedonia','Norway','Poland','Portugal','Romania','Slovakia','Slovenia','Spain','Sweden','Turkey','United Kingdom','United States of America']);

const $ = id => document.getElementById(id);
let globe, countries = [], focusId = 'iran' /* Iran is the latest news: front-page default focus (Bo, 2 Jan 2027) */, customFocus = null, tabId = 'total';
let altitude = 1.35, idleTimer = null, currentArcs = [], currentFlowPaths = [], zoomTimer = null;
let attackEls = [], attackClose = null; /* globe attack-marker zoom state */
let cubaMap = null, cubaMapLoading = null, cubaMapOpen = false;
let iraqMap = null, iraqMapOpen = false, iraqMarkers = [], iraqTimer = null, iraqPlaying = false;
let iranMap = null, iranMapOpen = false, iranMarkers = [], iranTimer = null, iranPlaying = false, iranSeaMarker = null;
let israelMap = null, israelMapOpen = false, israelMarkers = [], israelTimer = null, israelPlaying = false;
let sudanMap = null, sudanMapOpen = false, sudanMarkers = [], sudanTimer = null, sudanPlaying = false, sudanControlLayers = {};
let ukraineMap = null, ukraineMapOpen = false, ukraineTimer = null, ukrainePlaying = false, ukraineRenderer = null, ukraineLegalLayer = null, ukraineGoldLayer = null;
let russiaMap = null, russiaMapOpen = false, russiaMarkers = [], russiaTimer = null, russiaPlaying = false;
let ukraineOldLayers = [], ukraineOccLayers = [], ukraineContLayers = [], ukraineFlashLayers = [];
let lastPolyClick = { name:null, time:0 };
let currentView = 'global'; /* Iraq timeline lives under History only (Bo, 29 Dec 2026) */
function syncDetailMapHint(){ const open=cubaMapOpen || iraqMapOpen || iranMapOpen || israelMapOpen || sudanMapOpen || ukraineMapOpen || russiaMapOpen || (typeof yugoslaviaMapOpen!=='undefined' && yugoslaviaMapOpen); document.body.classList.toggle('detail-map-open', open); if(!open && typeof resetTimelineBars==='function') resetTimelineBars(); }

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
  return 'rgba(10,42,67,0.72)'; /* pressurers are NOT filled, gold border only; focus alone has gold fill */
}
/* Every pressuring country gets a gold border (Bo, 29 Dec 2026), not
   only the main one: Cuba is pressured by USA, Russia, China and
   EU and Mexico separately, so all their borders are gold. Thickness/intensity scale
   with percentage; the focus country stays distinct with gold FILL. */
function pressurerBorders(){
  const map = new Map();
  for(const [id,pct] of sortedValues()){
    const actor = ACTORS[id]; if(!actor) continue;
    const group = !!actor.group;
    for(const name of actorCountries(actor)){
      if(name === scenario().country) continue;
      const prev = map.get(name);
      if(!prev || pct > prev.pct) map.set(name, { pct, group });
    }
  }
  return map;
}
function goldBorderStyle(pct, group){
  const t = Math.sqrt(Math.max(0, Math.min(100, pct))) / 10; /* 0..1 */
  return {
    stroke: (0.17 + t * 0.32) * (group ? 0.62 : 1),
    color: `rgba(255,215,0,${(0.58 + t * 0.42).toFixed(2)})`
  };
}
function strokeColor(f){
  const name = countryName(f);
  if(name === scenario().country) return '#ffd700';
  const p = pressurerBorders().get(name);
  if(p) return goldBorderStyle(p.pct, p.group).color;
  return 'rgba(0,240,255,0.55)';
}

/* Thick border lines drawn as paths: gold focus border, and gold border
   for EVERY pressuring country (whole pressurer country never filled). */
function borderPaths(entries){
  const wanted = new Map(entries.map(e => [e.name, e])), paths = [];
  for(const f of countries){
    const entry = wanted.get(countryName(f));
    if(!entry) continue;
    const g = f.geometry; if(!g) continue;
    const polys = g.type === 'Polygon' ? [g.coordinates] : (g.type === 'MultiPolygon' ? g.coordinates : []);
    for(const poly of polys) for(const ring of poly){
      if(ring.length > 2){
        const step = Math.max(1, Math.ceil(ring.length / 500));
        paths.push({ coords:ring.filter((_,i) => i % step === 0).map(([lng,lat]) => [lat,lng]), stroke:entry.stroke, color:entry.color });
      }
    }
  }
  return paths;
}
function renderBorders(){
  /* Gold focus border (focus also gold-filled, so it stays distinct) +
     gold border for every pressurer, thicker/brighter with percentage.
     Group actors (EU/NATO) outline member borders thinner.
     Paths layer is borders only; pressure arcs animate themselves. */
  const entries = [{ name:scenario().country, stroke:0.34, color:'#ffd700' }];
  for(const [name,p] of pressurerBorders())
    entries.push({ name, ...goldBorderStyle(p.pct, p.group) });
  const paths = borderPaths(entries);
  globe.pathsData([...paths, ...currentFlowPaths])
    .pathPoints(d => d.coords)
    .pathPointLat(pt => pt[0]).pathPointLng(pt => pt[1])
    .pathPointAlt(pt => pt.length > 2 ? pt[2] : 0.02)
    .pathColor(d => d.color || '#ffd700')
    .pathStroke(d => d.stroke)
    .pathDashLength(d => d.dashLength ?? 1)
    .pathDashGap(d => d.dashGap ?? 0)
    .pathDashAnimateTime(d => d.dashAnimateTime ?? 0)
    .pathTransitionDuration(0);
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
  const base = Math.min(0.9, 0.22 + Math.sqrt(d.pct) / 13);
  const zoomThin = Math.pow(Math.max(0.10, Math.min(1, altitude / 1.35)), 1.35);
  return Math.max(0.035, base * zoomThin);
}
function arcAltitudeFor(a, sc, pct){
  /* Arcs clearly above the surface (Bo, 29 Dec 2026): the old low arcs
     sank into / behind the planet and read as static lines. Scaled by
     distance so short arcs stay inside the picture, but never so low
     that the line disappears into the globe. */
  const rad = Math.PI / 180;
  const dLat = (sc.capital[0] - a.capital[0]) * rad;
  const dLng = (sc.capital[1] - a.capital[1]) * rad;
  const h = Math.sin(dLat/2)**2 + Math.cos(a.capital[0]*rad) * Math.cos(sc.capital[0]*rad) * Math.sin(dLng/2)**2;
  const distDeg = 2 * Math.asin(Math.min(1, Math.sqrt(h))) / rad;
  return Math.min(0.34, 0.10 + distDeg / 300 + pct / 3000);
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
  /* ONE animated pressure line per arc (Bo, 29 Dec 2026): no static
     underlay plus thin overlay. The thick flag-color arc itself is the
     moving flow filling toward the focus country; stronger percentage
     = thicker and faster. */
  globe.arcsData(currentArcs)
    .arcColor(d => d.color)
    .arcStroke(arcStrokeWidth)
    .arcAltitude(d => d.altitude)
    .arcDashLength(0.24).arcDashGap(0.07)
    .arcDashAnimateTime(d => Math.max(700, 1800 - d.pct * 14));
  currentFlowPaths = [];
  renderBorders();

  /* Red epicenter rings expanding from the pressuring capital, Civ VI
     style -- the version Bo saw and liked. Bigger percentage = wider,
     faster rings; main pressurer widest. Animated flag-color arcs above
     carry the direction to the focus country. */
  if(globe.pointsData) globe.pointsData([]);
  const rings = vals.map(([id,pct]) => {
    const a = ACTORS[id], isMain = id === main;
    const maxRadius = Math.min(24, (5 + Math.sqrt(pct) * 2.1) * (isMain ? 1.12 : 1));
    const repeatPeriod = isMain ? 1600 : Math.max(1500, 2300 - pct * 9);
    return {
      lat:a.capital[0], lng:a.capital[1], pct, main:isMain,
      maxRadius, repeatPeriod,
      propagationSpeed:maxRadius / (repeatPeriod / 1000)
    };
  });
  /* Cuba attack layer (prototype, Bo 29 Dec 2026): only confirmed
     location is Port of Havana military facility / naval shipyard,
     Reuters 28 Dec 2026. City-level point, no invented exact coords. */
  globe.ringsData(rings)
    .ringLat(d => d.lat).ringLng(d => d.lng)
    .ringAltitude(0.018)
    .ringColor(d => t => `rgba(255,38,38,${((d.main ? 0.92 : 0.66) * (1 - t)).toFixed(3)})`)
    .ringMaxRadius(d => d.maxRadius)
    .ringPropagationSpeed(d => d.propagationSpeed)
    .ringRepeatPeriod(d => d.repeatPeriod)
    .ringResolution(64);
}


/* Big-event markers on the globe itself (Bo, 2 Jan 2027): like Cuba's
   Port of Havana marker, every notably large event gets an explosion
   sign with a plain label, date and source link on the globe. Iran gets
   the latest US/Israel attack on Tehran plus the Fordow biggest-bombs
   attack; Fordow's label sits below its point so the two never overlap. */
const GLOBE_ATTACK_MARKERS = {
  cuba: [{
    lat:23.11, lng:-82.37,
    title:'US attack — Port of Havana',
    meta:'28 Dec 2026 · source Reuters ↗',
    href:'https://www.reuters.com/world/americas/us-strikes-cuba-what-we-know-so-far-2026-12-28/',
    sourceTitle:'Source: Reuters, 28 Dec 2026'
  }],
  iran: [
    {
      lat:35.69, lng:51.39,
      title:'US/Israel attack — Tehran',
      meta:'2 Jan 2027 · source USA TODAY ↗',
      href:'https://www.usatoday.com/story/news/world/2027/01/01/us-attacks-iran-war-updates--live/93429976007/',
      sourceTitle:'Source: USA TODAY, 2 Jan 2027'
    },
    {
      lat:34.88, lng:50.99, placement:'below',
      title:'US biggest bombs — Fordow',
      meta:'22 Jun 2025 · source USNI ↗',
      href:'https://news.usni.org/2025/06/21/u-s-strikes-3-iranian-nuclear-sites-using-b-2s-sub-launched-tomahawks',
      sourceTitle:'Source: USNI News, 22 Jun 2025'
    }
  ]
};
function updateAttackMarker(){
  if(!attackEls.length) return;
  const close = altitude < 0.9;
  if(close === attackClose) return;
  attackClose = close;
  for(const {el, marker} of attackEls){
    const label = `<span>${marker.title}<br><small>${marker.meta}</small></span>`;
    const cls = `attackMarker${close ? ' close' : ''}${marker.placement === 'below' ? ' below' : ''}`;
    el.innerHTML = close
      ? `<a class="${cls}" href="${marker.href}" target="_blank" rel="noopener noreferrer" title="${marker.sourceTitle}"><span class="attackPlane" aria-hidden="true">✈</span><span class="attackRow"><span class="attackExplosion">💥</span>${label}</span></a>`
      : `<a class="${cls}" href="${marker.href}" target="_blank" rel="noopener noreferrer" title="${marker.sourceTitle}"><span class="attackExplosion">💥</span>${label}</a>`;
  }
}

/* Cuba zoom hologram map (Bo, 29 Dec 2026): detailed cities/roads/rail
   only when zoomed close to Cuba. Leaflet + OpenStreetMap tiles are lazy
   loaded on first close zoom, so the planet carries no extra weight.
   Zooming the map out past Cuba (or Back button) returns to globe. */
function loadCubaMapLib(){
  if(window.L) return Promise.resolve();
  if(cubaMapLoading) return cubaMapLoading;
  cubaMapLoading = new Promise((resolve,reject)=>{
    const css=document.createElement('link'); css.rel='stylesheet';
    css.href='vendor/leaflet.css?v=20270102-timelines-v19';
    document.head.appendChild(css);
    const js=document.createElement('script');
    js.src='vendor/leaflet.js?v=20270102-timelines-v19';
    js.onload=resolve; js.onerror=reject; document.head.appendChild(js);
  });
  return cubaMapLoading;
}
async function openCubaMap(){
  if(cubaMapOpen || focusId!=='cuba' || customFocus) return;
  cubaMapOpen = true;
  try{ await loadCubaMapLib(); }catch(e){ cubaMapOpen=false; return; }
  if(focusId!=='cuba'){ cubaMapOpen=false; return; }
  $('cubaMapWrap').hidden = false; syncDetailMapHint();
  if(!cubaMap){
    const bounds = L.latLngBounds([19.7,-85.2],[23.5,-73.9]);
    cubaMap = L.map('cubaMap',{ zoomControl:true, minZoom:6, maxZoom:15,
      worldCopyJump:false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
      maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(cubaMap);
    const cuba = countries.find(f=>countryName(f)==='Cuba');
    if(cuba) L.geoJSON(cuba,{ style:{ color:'#ffd700', weight:3, opacity:1,
      fillColor:'#ffd700', fillOpacity:0.10 } }).addTo(cubaMap);
    const icon = L.divIcon({ className:'cubaAttackIcon', iconSize:[190,96], iconAnchor:[95,82],
      html:'<span class="plane">✈</span><span class="boom">💥</span><span class="tag">Port of Havana · 28 Dec 2026</span>' });
    L.marker([23.11,-82.37],{ icon, interactive:false }).addTo(cubaMap);
    cubaMap.fitBounds(bounds);
    cubaMap.on('zoomend',()=>{ if(cubaMap.getZoom()<=6) closeCubaMap(); });
  }
  setTimeout(()=>cubaMap.invalidateSize(),60);
  wakeUI();
}
function closeCubaMap(){
  if(!cubaMapOpen) return;
  cubaMapOpen = false;
  $('cubaMapWrap').hidden = true; syncDetailMapHint();
  altitude = 1.0;
  globe.pointOfView({lat:24,lng:-79,altitude:1.0},0);
  updateAttackMarker(); wakeUI();
}
function maybeCubaMap(){
  if(focusId==='cuba' && !customFocus && altitude < 0.62) openCubaMap();
  else if(cubaMapOpen && focusId!=='cuba') closeCubaMap();
}


/* Iraq war timeline map (Bo, 29 Dec 2026): same lazy hologram map as
   Cuba, plus timeline. Events city-level, dates/sources verified from
   NDU Iraq Timeline and CNN ISIS Fast Facts. Icons show method. */
const IRAQ_SRC1='https://ndupress.ndu.edu/Media/News/News-Article-View/Article/915981/annex-c-iraq-timeline/';
const IRAQ_SRC2='https://www.cnn.com/world/isis-fast-facts?cid=external-feeds_iluminar_meta';
const IRAQ_EVENTS=[
 {date:'2003-03-20',lat:33.31,lng:44.36,icon:'✈',city:'Baghdad',label:'US-led invasion begins — air attacks on Baghdad',src:IRAQ_SRC1,srcName:'NDU Timeline'},
 {date:'2003-04-09',lat:33.31,lng:44.36,icon:'🛡️',city:'Baghdad',label:'Baghdad falls, Saddam regime collapses',src:IRAQ_SRC1,srcName:'NDU Timeline'},
 {date:'2003-08-19',lat:33.31,lng:44.36,icon:'💥',city:'Baghdad',label:'Truck bomb destroys UN headquarters',src:IRAQ_SRC1,srcName:'NDU Timeline'},
 {date:'2003-12-13',lat:34.60,lng:43.68,icon:'🛡️',city:'Tikrit',label:'Saddam Hussein captured near Tikrit',src:IRAQ_SRC1,srcName:'NDU Timeline'},
 {date:'2004-11-07',lat:33.35,lng:43.78,icon:'🛡️',city:'Fallujah',label:'Second Battle of Fallujah begins',src:IRAQ_SRC1,srcName:'NDU Timeline'},
 {date:'2006-02-22',lat:34.20,lng:43.87,icon:'💥',city:'Samarra',label:'Al-Askari shrine bombing ignites civil war',src:IRAQ_SRC1,srcName:'NDU Timeline'},
 {date:'2007-01-10',lat:33.31,lng:44.36,icon:'🛡️',city:'Baghdad',label:'US troop surge announced',src:IRAQ_SRC1,srcName:'NDU Timeline'},
 {date:'2011-12-18',lat:30.51,lng:47.81,icon:'🛡️',city:'Basra',label:'Last US combat troops leave Iraq',src:IRAQ_SRC1,srcName:'NDU Timeline'},
 {date:'2014-06-10',lat:36.34,lng:43.13,icon:'🛡️',city:'Mosul',label:'ISIS captures Mosul',src:IRAQ_SRC2,srcName:'CNN'},
 {date:'2014-08-08',lat:36.19,lng:44.01,icon:'✈',city:'Erbil',label:'US air attacks resume against ISIS',src:IRAQ_SRC2,srcName:'CNN'},
 {date:'2016-10-17',lat:36.34,lng:43.13,icon:'🛡️',city:'Mosul',label:'Battle to retake Mosul begins',src:IRAQ_SRC2,srcName:'CNN'},
 {date:'2017-07-10',lat:36.34,lng:43.13,icon:'🛡️',city:'Mosul',label:'Mosul liberated from ISIS',src:IRAQ_SRC2,srcName:'CNN'},
 {date:'2017-12-09',lat:33.31,lng:44.36,icon:'💥',city:'Baghdad',label:'Iraq declares ISIS defeated in Iraq',src:IRAQ_SRC2,srcName:'CNN'},
 {date:'2020-01-03',lat:33.26,lng:44.23,icon:'🚀',city:'Baghdad',label:'US drone attack kills Qasem Soleimani',src:IRAQ_SRC2,srcName:'CNN'}
];

/* Shared timeline playback engine (Bo, 2 Jan 2027): ONE engine for every
   detailed map (Iraq, Iran, Israel, Sudan, Ukraine) so play/next/prev/scrub
   behave identically everywhere.
   Why timelines "randomly stopped" before: (a) each map had its own fixed
   setInterval increment, so a throttled/janky tab silently fell behind and
   looked frozen; (b) position was read back from the scrub slider rounded to
   1000 steps, so clustered events (e.g. Iran June 2025, days apart) rounded
   onto the same step and Next landed on the same event again; (c) arrows and
   scrub clicks always stopped playback, so pressing Next during play killed it.
   Now: position is kept precisely in the player (scrub is 10000 steps and only
   a display), time advances by real timestamp, Next/Prev use a half-day
   tolerance, and stepping/scrubbing preserves the playing state. At the end
   the story holds briefly, then loops. */
const TL_SCRUB_MAX=10000;
const tlPlayers={};
function tlClampFrac(f){ return Math.min(1,Math.max(0,+f||0)); }
function tlSync(name,frac){ const p=tlPlayers[name]; if(p && !p.applying) p.frac=tlClampFrac(frac); }
function tlApply(p,frac){ p.frac=tlClampFrac(frac); p.applying=true; try{ p.setTime(p.frac); }finally{ p.applying=false; } }
function tlSetPlaying(p,on){ p.playing=on; if(p.syncPlaying) p.syncPlaying(on);
  const b=$(p.name+'Play'); if(b) b.textContent=on?'⏸':'▶'; }
function tlStop(name){ const p=tlPlayers[name]; if(!p) return;
  if(p.timer) clearInterval(p.timer); p.timer=null; p.holdUntil=0; tlSetPlaying(p,false); }
function tlStart(p){
  if(p.timer) clearInterval(p.timer);
  if(p.frac>=0.999) p.frac=0;
  tlSetPlaying(p,true);
  p.last=performance.now(); p.holdUntil=0;
  p.timer=setInterval(()=>{
    if(!p.playing) return;
    const now=performance.now();
    let dt=(now-p.last)/1000; p.last=now;
    if(now<p.holdUntil) return;
    if(!(dt>0)) return;
    if(dt>1) dt=1; /* tab asleep/throttled: advance at most 1s, never jump or stall */
    p.frac+=dt/p.duration;
    if(p.frac>=1){
      tlApply(p,1);
      if(p.loop){ p.frac=0; p.holdUntil=now+1800; p.last=now; }
      else tlStop(p.name);
      return;
    }
    tlApply(p,p.frac);
  },50);
}
function tlToggle(name){ const p=tlPlayers[name]; if(!p) return;
  if(p.playing) tlStop(name); else tlStart(p); }
function tlStep(name,dir){
  const p=tlPlayers[name]; if(!p) return;
  const wasPlaying=p.playing;
  const cur=p.fracToTime?p.fracToTime(p.frac):p.t0+(p.t1-p.t0)*p.frac;
  /* Half a day (or one scrub step) of tolerance: clustered events days apart
     must still step cleanly instead of landing on themselves. */
  const eps=Math.max(43200000,(p.t1-p.t0)/TL_SCRUB_MAX);
  let target;
  if(dir>0) target=p.times.find(t=>t>cur+eps) ?? p.times[0];
  else target=[...p.times].reverse().find(t=>t<cur-eps) ?? p.times[p.times.length-1];
  tlApply(p,p.timeToFrac?p.timeToFrac(target):(target-p.t0)/(p.t1-p.t0));
  const ev=[...p.events].reverse().find(x=>Date.parse(x.date)===target);
  const map=p.getMap && p.getMap();
  if(map && ev) map.setView([ev.lat,ev.lng],Math.max(map.getZoom(),p.zoom||7),{animate:true});
  if(wasPlaying){ p.last=performance.now(); p.holdUntil=0; if(!p.timer) tlStart(p); }
}
function wireTimeline(name,cfg){
  const scrub=$(name+'Scrub');
  if(scrub){ scrub.max=TL_SCRUB_MAX; scrub.step=1; }
  const p=tlPlayers[name]={ name, frac:scrub?tlClampFrac(scrub.value/TL_SCRUB_MAX):0,
    playing:false, timer:null, last:0, holdUntil:0, applying:false,
    events:cfg.events, t0:cfg.t0, t1:cfg.t1, setTime:cfg.setTime, getMap:cfg.getMap,
    zoom:cfg.zoom, duration:cfg.duration||24, loop:cfg.loop!==false, syncPlaying:cfg.syncPlaying,
    fracToTime:cfg.fracToTime, timeToFrac:cfg.timeToFrac,
    times:[...new Set(cfg.events.map(ev=>Date.parse(ev.date)))].sort((a,b)=>a-b) };
  if(scrub) scrub.addEventListener('input',ev=>{
    const wasPlaying=p.playing;
    tlApply(p,ev.target.value/TL_SCRUB_MAX);
    if(wasPlaying){ p.last=performance.now(); p.holdUntil=0; if(!p.timer) tlStart(p); }
  });
  const prev=$(name+'Prev'), next=$(name+'Next'), play=$(name+'Play');
  if(prev) prev.onclick=()=>tlStep(name,-1);
  if(next) next.onclick=()=>tlStep(name,1);
  if(play) play.onclick=()=>tlToggle(name);
  return p;
}

const iraqT0=Date.parse(IRAQ_EVENTS[0].date), iraqT1=Date.parse(IRAQ_EVENTS[IRAQ_EVENTS.length-1].date);
function iraqSetTime(frac){ tlSync('iraq',frac);
  const t=iraqT0+(iraqT1-iraqT0)*frac;
  let current=null;
  IRAQ_EVENTS.forEach((e,i)=>{
    const on=Date.parse(e.date)<=t;
    if(on) current=e;
    if(iraqMarkers[i]){
      const el=iraqMarkers[i].getElement();
      if(el){ el.style.display=on?'':'none'; el.classList.toggle('old', on && e!==current); }
    }
  });
  const d=new Date(t);
  $('iraqDate').textContent=d.toISOString().slice(0,10);
  $('iraqEventLabel').innerHTML=current
    ? `${current.icon} <b>${current.city}</b> · ${current.date} — ${current.label} · <a href="${current.src}" target="_blank" rel="noopener noreferrer">${current.srcName} ↗</a>`
    : 'Press play — the story starts in 2003.';
  $('iraqScrub').value=Math.round(frac*TL_SCRUB_MAX);
}
function iraqStop(){ tlStop('iraq'); iraqPlaying=false; clearInterval(iraqTimer); const b=$('iraqPlay'); if(b)b.textContent='▶'; }
async function openIraqMap(){
  if(iraqMapOpen || currentView!=='history' || focusId!=='iraq' || customFocus) return;
  iraqMapOpen=true;
  try{ await loadCubaMapLib(); }catch(e){ iraqMapOpen=false; return; }
  if(focusId!=='iraq' || currentView!=='history'){ iraqMapOpen=false; return; }
  $('iraqMapWrap').hidden=false; syncDetailMapHint();
  if(!iraqMap){
    const bounds=L.latLngBounds([28.5,38.5],[37.6,49.0]);
    iraqMap=L.map('iraqMap',{zoomControl:true,minZoom:5,maxZoom:15,});
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(iraqMap);
    const iraq=countries.find(f=>countryName(f)==='Iraq');
    if(iraq) L.geoJSON(iraq,{style:{color:'#ffd700',weight:3,opacity:1,fillColor:'#ffd700',fillOpacity:0.10}}).addTo(iraqMap);
    iraqMarkers=IRAQ_EVENTS.map(e=>{
      const icon=L.divIcon({className:'iraqEventIcon',iconSize:[150,84],iconAnchor:[75,72],
        html:`<span class="weapon">${e.icon}</span><span class="boom">💥</span><span class="tag">${e.city} · ${e.date}</span>`});
      return L.marker([e.lat,e.lng],{icon,interactive:false}).addTo(iraqMap);
    });
    $('iraqTicks').innerHTML=IRAQ_EVENTS.map(e=>
      `<i style="left:${((Date.parse(e.date)-iraqT0)/(iraqT1-iraqT0)*100).toFixed(2)}%" title="${e.date} ${e.city}"></i>`).join('');
    wireTimeline('iraq',{events:IRAQ_EVENTS,t0:iraqT0,t1:iraqT1,setTime:iraqSetTime,getMap:()=>iraqMap,zoom:7,duration:24,syncPlaying:v=>{iraqPlaying=v;}});
    iraqMap.fitBounds(bounds);
    iraqMap.on('zoomend',()=>{ if(iraqMap.getZoom()<=5) closeIraqMap(); });
  }
  iraqSetTime($('iraqScrub').value/TL_SCRUB_MAX);
  setTimeout(()=>iraqMap.invalidateSize(),60);
  wakeUI();
}
function closeIraqMap(){
  if(!iraqMapOpen) return;
  iraqStop(); iraqMapOpen=false; $('iraqMapWrap').hidden=true; syncDetailMapHint();
  altitude=1.05; globe.pointOfView({lat:33.2,lng:44.4,altitude:1.05},0); wakeUI();
}
function maybeIraqMap(){
  if(currentView==='history' && focusId==='iraq' && !customFocus && altitude<0.62) openIraqMap();
  else if(iraqMapOpen && focusId!=='iraq') closeIraqMap();
}

/* Iran war timeline map (Bo, 29 Dec 2026): same lazy hologram map as
   Iraq — Bo meant Iran (current), Iraq map kept too. Events city-level,
   2024-2026 direct Iran/Israel/US attacks, sources linked per event. */
const IRAN_SRC_TIMELINE='https://www.jewsnews.co.il/explainers/iran-israel-timeline/';
const IRAN_SRC_ISW='https://understandingwar.org/research/middle-east/iran-update-special-report-june-22-2025-morning-edition/';
const IRAN_SRC_USNI='https://news.usni.org/2025/06/21/u-s-strikes-3-iranian-nuclear-sites-using-b-2s-sub-launched-tomahawks';
const IRAN_SRC_REUTERS_2026='https://www.reuters.com/world/middle-east/trump-says-nobody-knows-who-is-running-iran-2026-10-06/';
const IRAN_SRC_QESHM='https://www.reuters.com/world/middle-east/us-struck-irans-qeshm-island-wall-street-journal-reports-2026-11-03/';
const IRAN_SRC_USATODAY_2027='https://www.usatoday.com/story/news/world/2027/01/01/us-attacks-iran-war-updates--live/93429976007/';
const IRAN_SRC_HORMUZ='https://www.reuters.com/world/middle-east/tanker-attacked-off-iraq-another-hormuz-ukmto-says-2026-12-29/';
const IRAN_EVENTS=[
 {date:'2024-04-13',lat:32.08,lng:34.78,icon:'🚀',city:'Tel Aviv',label:'Iran first direct attack on Israel — 300+ drones and missiles',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2024-04-19',lat:32.65,lng:51.67,icon:'✈',city:'Isfahan',label:'Israel limited air attack near Isfahan air defence',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2024-07-31',lat:35.69,lng:51.39,icon:'💥',city:'Tehran',label:'Hamas leader Ismail Haniyeh killed in Tehran',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2024-10-01',lat:32.08,lng:34.78,icon:'🚀',city:'Tel Aviv',label:'Iran fires about 180 ballistic missiles at Israel',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2024-10-26',lat:35.69,lng:51.39,icon:'✈',city:'Tehran',label:'Israel openly attacks Iran — air defences and missile sites',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2025-06-13',lat:33.72,lng:51.73,icon:'✈',city:'Natanz',label:'Israel opens 12-day war — Natanz nuclear site attacked',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2025-06-13',lat:35.69,lng:51.39,icon:'✈',city:'Tehran',label:'Tehran command sites attacked, commanders killed',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2025-06-14',lat:27.47,lng:52.61,icon:'✈',city:'South Pars',label:'Israel attacks South Pars gas field refinery',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2025-06-16',lat:35.69,lng:51.39,icon:'✈',city:'Tehran',label:'Israel attacks Iranian state TV (IRIB) live on air',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2025-06-19',lat:34.37,lng:49.24,icon:'✈',city:'Arak',label:'Israel attacks Arak heavy water reactor',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2025-06-22',lat:34.88,lng:50.99,icon:'✈',city:'Fordow',tag:'💥 Fordow · B-2 bunker-buster',label:'USA drops 12 GBU-57 bunker-buster bombs — the biggest bombs — on Fordow nuclear site',src:IRAN_SRC_USNI,srcName:'USNI'},
 {date:'2025-06-22',lat:33.72,lng:51.73,icon:'✈',city:'Natanz',label:'USA drops 2 more GBU-57 bunker-buster bombs on Natanz',src:IRAN_SRC_USNI,srcName:'USNI'},
 {date:'2025-06-22',lat:32.65,lng:51.67,icon:'🚀',city:'Isfahan',label:'US cruise missiles attack Isfahan nuclear site',src:IRAN_SRC_ISW,srcName:'ISW'},
 {date:'2025-06-24',lat:35.69,lng:51.39,icon:'💥',city:'Tehran',label:'Ceasefire ends the 12-day war',src:IRAN_SRC_TIMELINE,srcName:'Timeline'},
 {date:'2026-02-28',lat:35.69,lng:51.39,icon:'✈',city:'Tehran',label:'US-Israel war on Iran begins — Khamenei killed',src:IRAN_SRC_REUTERS_2026,srcName:'Reuters'},
 {date:'2026-11-02',lat:26.96,lng:56.27,icon:'✈',city:'Qeshm Island',label:'US limited defensive attack on Qeshm Island',src:IRAN_SRC_QESHM,srcName:'Reuters'},
 {date:'2026-12-28',lat:26.20,lng:56.25,icon:'💥',city:'Strait of Hormuz',label:'Tanker attacked in Strait of Hormuz off Khasab',src:IRAN_SRC_HORMUZ,srcName:'Reuters'},
 {date:'2027-01-02',lat:35.69,lng:51.39,icon:'✈',city:'Tehran',label:'USA and Israel attack Iran again — explosions in Tehran',src:IRAN_SRC_USATODAY_2027,srcName:'USA TODAY'},
 {date:'2027-01-02',lat:36.30,lng:59.61,icon:'💥',city:'Mashhad',label:'Explosions reported in Mashhad as attacks resume',src:IRAN_SRC_USATODAY_2027,srcName:'USA TODAY'},
 {date:'2027-01-02',lat:32.08,lng:34.78,icon:'🚀',city:'Tel Aviv',label:'Iran fires missiles back toward Israel',src:IRAN_SRC_USATODAY_2027,srcName:'USA TODAY'}
];
const iranT0=Date.parse(IRAN_EVENTS[0].date), iranT1=Date.parse(IRAN_EVENTS[IRAN_EVENTS.length-1].date);
function iranSetTime(frac){ tlSync('iran',frac);
  const t=iranT0+(iranT1-iranT0)*frac;
  let current=null;
  IRAN_EVENTS.forEach((ev,i)=>{
    const on=Date.parse(ev.date)<=t;
    if(on) current=ev;
    if(iranMarkers[i]){
      const el=iranMarkers[i].getElement();
      /* Markers/descriptions always visible (Bo): future events dimmed,
         never hidden, tags stay like the phenomenal Iran view. */
      if(el){ el.style.display=''; el.classList.toggle('future', !on); el.classList.toggle('old', false); }
    }
  });
  const d=new Date(t);
  $('iranDate').textContent=d.toISOString().slice(0,10);
  $('iranEventLabel').innerHTML=current
    ? `${current.icon} <b>${current.city}</b> · ${current.date} — ${current.label} · <a href="${current.src}" target="_blank" rel="noopener noreferrer">${current.srcName} ↗</a>`
    : 'Press play — the story starts in 2024.';
  $('iranScrub').value=Math.round(frac*TL_SCRUB_MAX);
  if(iranSeaMarker){ const el=iranSeaMarker.getElement(); if(el) el.style.display=''; }
}
function iranStop(){ tlStop('iran'); iranPlaying=false; clearInterval(iranTimer); const b=$('iranPlay'); if(b)b.textContent='▶'; }
async function openIranMap(){
  if(iranMapOpen || focusId!=='iran' || customFocus) return;
  iranMapOpen=true;
  try{ await loadCubaMapLib(); }catch(err){ iranMapOpen=false; return; }
  if(focusId!=='iran'){ iranMapOpen=false; return; }
  $('iranMapWrap').hidden=false; syncDetailMapHint();
  if(!iranMap){
    const bounds=L.latLngBounds([21.0,32.0],[40.5,64.5]); /* regional: Israel, Iraq, Gulf, Hormuz, sea */
    /* center+zoom up front: layers added before Leaflet has a view throw
       in the path renderer and markers/descriptions never appear. */
    iranMap=L.map('iranMap',{zoomControl:true,minZoom:4,maxZoom:15,center:[31,48],zoom:5});
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(iranMap);
    const iran=countries.find(f=>countryName(f)==='Iran');
    if(iran) L.geoJSON(iran,{style:{color:'#ffd700',weight:3,opacity:1,fillColor:'#ffd700',fillOpacity:0.10}}).addTo(iranMap);
    /* Neighboring conflict countries stay in frame (Bo): Israel, Iraq and
       the Gulf states outlined cyan with plain labels. */
    ['Israel','Iraq','Saudi Arabia','United Arab Emirates','Qatar','Kuwait','Oman','Bahrain','Lebanon','Syria','Jordan'].forEach(name=>{
      const f=countries.find(x=>countryName(x)===name); if(!f) return;
      L.geoJSON(f,{style:{color:'#00f0ff',weight:2,opacity:.85,fillColor:'#00f0ff',fillOpacity:0.04}}).addTo(iranMap);
    });
    [['🇮🇱 Israel',31.2,35.0],['🇮🇶 Iraq',33.2,44.4],['Saudi Arabia',24.6,45.1],['UAE',24.2,54.3],['Qatar',25.3,51.2],['Kuwait',29.3,47.5],['Oman',21.5,57.0]].forEach(([label,lat,lng])=>{
      L.marker([lat,lng],{interactive:false,icon:L.divIcon({className:'regionLabel',iconSize:[150,24],iconAnchor:[75,12],html:`<span>${label}</span>`})}).addTo(iranMap);
    });
    /* Strait of Hormuz: always labeled, key chokepoint. */
    L.circle([26.56,56.25],{radius:65000,color:'#ff2d2d',weight:2,fillColor:'#ff2d2d',fillOpacity:.12}).addTo(iranMap);
    L.marker([26.56,56.25],{interactive:false,icon:L.divIcon({className:'hormuzLabel',iconSize:[190,30],iconAnchor:[95,42],html:'<span>🌊 Strait of Hormuz</span>'})}).addTo(iranMap);
    /* USA attacked from the sea (22 Jun 2025 submarine Tomahawks at Isfahan):
       marker sits in the sea, exact spot was not disclosed. */
    iranSeaMarker=L.marker([22.6,59.8],{interactive:false,icon:L.divIcon({className:'usaSeaLabel',iconSize:[230,64],iconAnchor:[115,32],
      html:'<span>🚀 🇺🇸 USA — attack from the sea<br><small>submarine missiles · 22 Jun 2025 · exact spot not disclosed</small></span>'})}).addTo(iranMap);
    iranMarkers=IRAN_EVENTS.map(ev=>{
      const icon=L.divIcon({className:'iranEventIcon',iconSize:[150,84],iconAnchor:[75,72],
        html:`<span class="ring"></span><span class="weapon">${ev.icon}</span><span class="boom">💥</span><span class="tag">${ev.tag||ev.city+' · '+ev.date}</span>`});
      return L.marker([ev.lat,ev.lng],{icon,interactive:false}).addTo(iranMap);
    });
    $('iranTicks').innerHTML=IRAN_EVENTS.map(ev=>
      `<i style="left:${((Date.parse(ev.date)-iranT0)/(iranT1-iranT0)*100).toFixed(2)}%" title="${ev.date} ${ev.city}"></i>`).join('');
    wireTimeline('iran',{events:IRAN_EVENTS,t0:iranT0,t1:iranT1,setTime:iranSetTime,getMap:()=>iranMap,zoom:6,duration:24,syncPlaying:v=>{iranPlaying=v;}});
    iranMap.fitBounds(bounds);
    $('iranScrub').value=TL_SCRUB_MAX; /* open on latest event, all descriptions up */
  }
  iranSetTime($('iranScrub').value/TL_SCRUB_MAX);
  setTimeout(()=>{ iranMap.invalidateSize();
    iranMap.fitBounds(L.latLngBounds([21.0,32.0],[40.5,64.5])); },60);
  wakeUI();
}
function closeIranMap(){
  if(!iranMapOpen) return;
  iranStop(); iranMapOpen=false; $('iranMapWrap').hidden=true; syncDetailMapHint();
  altitude=1.45; globe.pointOfView({lat:32,lng:53,altitude:1.45},0); wakeUI();
}
function maybeIranMap(){
  if(focusId==='iran' && !customFocus && altitude<0.62) openIranMap();
  else if(iranMapOpen && focusId!=='iran') closeIranMap();
}

/* Israel war timeline map (Bo, 29 Dec 2026): same lazy hologram map as
   Iraq — Events city-level,
   2023-2026 multi-front war, sources linked per event. */
const ISRAEL_SRC_ADL='https://www.adl.org/resources/backgrounder/october-7th-war-timeline-key-events-and-issues';
const ISRAEL_SRC_LOOP='https://inthelooplive.com/timelines/israel-gaza-lebanon/';
const ISRAEL_EVENTS=[
 {date:'2023-10-07',lat:31.39,lng:34.47,icon:'🛡️',city:'Southern Israel',label:'Hamas attack from Gaza — about 1,200 killed, hostages taken',src:ISRAEL_SRC_ADL,srcName:'ADL Timeline'},
 {date:'2023-10-08',lat:33.28,lng:35.57,icon:'🚀',city:'Northern Israel',label:'Hezbollah opens northern front with rocket fire',src:ISRAEL_SRC_ADL,srcName:'ADL Timeline'},
 {date:'2023-10-27',lat:31.50,lng:34.47,icon:'🛡️',city:'Gaza City',label:'Israel begins ground operation in Gaza',src:ISRAEL_SRC_ADL,srcName:'ADL Timeline'},
 {date:'2024-04-13',lat:32.08,lng:34.78,icon:'🚀',city:'Tel Aviv',label:'Iran first direct drone and missile attack on Israel',src:ISRAEL_SRC_ADL,srcName:'ADL Timeline'},
 {date:'2024-09-17',lat:33.89,lng:35.50,icon:'💥',city:'Beirut',label:'Hezbollah pagers explode across Lebanon',src:ISRAEL_SRC_LOOP,srcName:'Timeline'},
 {date:'2024-09-27',lat:33.85,lng:35.51,icon:'✈',city:'Beirut',label:'Israeli air attack kills Hezbollah leader Hassan Nasrallah',src:ISRAEL_SRC_LOOP,srcName:'Timeline'},
 {date:'2024-10-01',lat:33.10,lng:35.58,icon:'🛡️',city:'South Lebanon',label:'Israeli troops cross into Lebanon',src:ISRAEL_SRC_LOOP,srcName:'Timeline'},
 {date:'2024-10-01',lat:32.08,lng:34.78,icon:'🚀',city:'Tel Aviv',label:'Iran fires about 180 ballistic missiles at Israel',src:ISRAEL_SRC_ADL,srcName:'ADL Timeline'},
 {date:'2024-10-16',lat:31.29,lng:34.25,icon:'🛡️',city:'Rafah',label:'Hamas leader Yahya Sinwar killed in Rafah',src:ISRAEL_SRC_ADL,srcName:'ADL Timeline'},
 {date:'2024-11-27',lat:33.89,lng:35.50,icon:'💥',city:'Beirut',label:'Israel–Hezbollah ceasefire takes effect',src:ISRAEL_SRC_LOOP,srcName:'Timeline'},
 {date:'2025-01-19',lat:31.50,lng:34.47,icon:'💥',city:'Gaza City',label:'Gaza ceasefire and hostage exchange begin',src:ISRAEL_SRC_LOOP,srcName:'Timeline'},
 {date:'2025-03-18',lat:31.50,lng:34.47,icon:'✈',city:'Gaza City',label:'Gaza ceasefire ends, war resumes',src:ISRAEL_SRC_LOOP,srcName:'Timeline'},
 {date:'2025-06-13',lat:32.08,lng:34.78,icon:'✈',city:'Tel Aviv',label:'Israel opens 12-day war with Iran; missiles answer',src:ISRAEL_SRC_ADL,srcName:'ADL Timeline'},
 {date:'2025-06-24',lat:32.08,lng:34.78,icon:'💥',city:'Tel Aviv',label:'Israel–Iran ceasefire ends the 12-day war',src:ISRAEL_SRC_ADL,srcName:'ADL Timeline'},
 {date:'2025-10-10',lat:31.50,lng:34.47,icon:'💥',city:'Gaza City',label:'New Gaza ceasefire begins',src:ISRAEL_SRC_LOOP,srcName:'Timeline'},
 {date:'2026-03-02',lat:33.28,lng:35.57,icon:'🚀',city:'Northern Israel',label:'Hezbollah fires on northern Israel again',src:ISRAEL_SRC_LOOP,srcName:'Timeline'}
];
const israelT0=Date.parse(ISRAEL_EVENTS[0].date), israelT1=Date.parse(ISRAEL_EVENTS[ISRAEL_EVENTS.length-1].date);
function israelSetTime(frac){ tlSync('israel',frac);
  const t=israelT0+(israelT1-israelT0)*frac;
  let current=null;
  ISRAEL_EVENTS.forEach((ev,i)=>{
    const on=Date.parse(ev.date)<=t;
    if(on) current=ev;
    if(israelMarkers[i]){
      const el=israelMarkers[i].getElement();
      if(el){ el.style.display=on?'':'none'; el.classList.toggle('old', on && ev!==current); }
    }
  });
  const d=new Date(t);
  $('israelDate').textContent=d.toISOString().slice(0,10);
  $('israelEventLabel').innerHTML=current
    ? `${current.icon} <b>${current.city}</b> · ${current.date} — ${current.label} · <a href="${current.src}" target="_blank" rel="noopener noreferrer">${current.srcName} ↗</a>`
    : 'Press play — the story starts in 2023.';
  $('israelScrub').value=Math.round(frac*TL_SCRUB_MAX);
}
function israelStop(){ tlStop('israel'); israelPlaying=false; clearInterval(israelTimer); const b=$('israelPlay'); if(b)b.textContent='▶'; }
async function openIsraelMap(){
  if(israelMapOpen || focusId!=='israel' || customFocus) return;
  israelMapOpen=true;
  try{ await loadCubaMapLib(); }catch(err){ israelMapOpen=false; return; }
  if(focusId!=='israel'){ israelMapOpen=false; return; }
  $('israelMapWrap').hidden=false; syncDetailMapHint();
  if(!israelMap){
    const bounds=L.latLngBounds([29.4,33.8],[34.7,36.7]);
    israelMap=L.map('israelMap',{zoomControl:true,minZoom:5,maxZoom:15,});
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(israelMap);
    const israel=countries.find(f=>countryName(f)==='Israel');
    if(israel) L.geoJSON(israel,{style:{color:'#ffd700',weight:3,opacity:1,fillColor:'#ffd700',fillOpacity:0.10}}).addTo(israelMap);
    israelMarkers=ISRAEL_EVENTS.map(ev=>{
      const icon=L.divIcon({className:'israelEventIcon',iconSize:[150,84],iconAnchor:[75,72],
        html:`<span class="ring"></span><span class="weapon">${ev.icon}</span><span class="boom">💥</span><span class="tag">${ev.city} · ${ev.date}</span>`});
      return L.marker([ev.lat,ev.lng],{icon,interactive:false}).addTo(israelMap);
    });
    $('israelTicks').innerHTML=ISRAEL_EVENTS.map(ev=>
      `<i style="left:${((Date.parse(ev.date)-israelT0)/(israelT1-israelT0)*100).toFixed(2)}%" title="${ev.date} ${ev.city}"></i>`).join('');
    wireTimeline('israel',{events:ISRAEL_EVENTS,t0:israelT0,t1:israelT1,setTime:israelSetTime,getMap:()=>israelMap,zoom:8,duration:24,syncPlaying:v=>{israelPlaying=v;}});
    israelMap.fitBounds(bounds);
    israelMap.on('zoomend',()=>{ if(israelMap.getZoom()<=5) closeIsraelMap(); });
  }
  israelSetTime($('israelScrub').value/TL_SCRUB_MAX);
  setTimeout(()=>israelMap.invalidateSize(),60);
  wakeUI();
}
function closeIsraelMap(){
  if(!israelMapOpen) return;
  israelStop(); israelMapOpen=false; $('israelMapWrap').hidden=true; syncDetailMapHint();
  altitude=1.15; globe.pointOfView({lat:31.5,lng:35,altitude:1.15},0); wakeUI();
}
function maybeIsraelMap(){
  if(focusId==='israel' && !customFocus && altitude<0.62) openIsraelMap();
  else if(israelMapOpen && focusId!=='israel') closeIsraelMap();
}



/* Sudan war timeline map (Bo, 31 Dec 2026): regional hologram map,
   7 events from Sudan pack, occupation colour phases (schematic regions,
   not exact frontlines), outside pressure with attribution. */
const SUDAN_SRC_CFR='https://www.cfr.org/global-conflict-tracker/conflict/power-struggle-sudan/alerts';
const SUDAN_SRC_CHRON='https://en.wikipedia.org/wiki/List_of_engagements_during_the_Sudanese_civil_war_(2023%E2%80%93present)';
const SUDAN_EVENTS=[
 {date:'2023-04-15',lat:15.50,lng:32.56,icon:'🛡️',city:'Khartoum',label:'Fighting breaks out between the army (SAF) and the RSF — war begins in the capital',src:SUDAN_SRC_CHRON,srcName:'Chronology'},
 {date:'2023-11-04',lat:12.05,lng:24.88,icon:'🛡️',city:'Darfur',label:'RSF takes most of Darfur in the west (Nyala 26 Oct, Geneina 4 Nov)',src:SUDAN_SRC_CHRON,srcName:'Chronology'},
 {date:'2023-12-18',lat:14.40,lng:33.52,icon:'🛡️',city:'Wad Madani',label:'RSF enters the Gezira capital, farmland south of Khartoum',src:SUDAN_SRC_CHRON,srcName:'Chronology'},
 {date:'2025-03-25',lat:15.50,lng:32.56,icon:'🛡️',city:'Khartoum',label:'Army retakes the capital (palace 21 Mar, airport 25 Mar); RSF pulls out',src:SUDAN_SRC_CHRON,srcName:'Chronology'},
 {date:'2025-10-26',lat:13.62,lng:25.35,icon:'💥',city:'El Fasher',label:'After a siege of 500+ days, the last big Darfur city outside RSF control falls to the RSF',src:SUDAN_SRC_CHRON,srcName:'Chronology'},
 {date:'2026-01-01',lat:13.18,lng:30.22,icon:'🛡️',city:'El-Obeid',label:'2026: heaviest fighting moves to Kordofan and Blue Nile; RSF pushes toward El-Obeid',src:SUDAN_SRC_CFR,srcName:'CFR'},
 {date:'2026-12-27',lat:12.97,lng:36.16,icon:'💥',city:'Gallabat / Gedaref',label:'Clashes on the Ethiopia border — Sudan calls Ethiopia an “aggressor state”; Ethiopia denies it. Thousands flee, crossing closed',src:SUDAN_SRC_CFR,srcName:'CFR'}
];
const sudanT0=Date.parse(SUDAN_EVENTS[0].date), sudanT1=Date.parse(SUDAN_EVENTS[SUDAN_EVENTS.length-1].date) /* ends on last event 2026-12-27 Gallabat/Gedaref */;
/* Schematic control regions (approx. shapes for reading the phases,
   labelled as approximate in the legend — not surveyed frontlines). */
const SUDAN_REGIONS={
 khartoum:[[16.2,31.9],[16.2,33.2],[15.0,33.4],[14.8,32.0]],
 darfur:[[16.0,22.0],[16.0,27.5],[11.0,27.8],[10.3,22.4]],
 gezira:[[15.0,32.4],[15.0,34.3],[13.4,34.0],[13.5,32.6]],
 kordofan:[[15.2,27.8],[15.2,32.4],[11.8,32.2],[11.5,28.2]],
 east:[[18.5,34.0],[18.5,38.6],[12.2,38.2],[12.0,34.2]]
};
function sudanSetTime(frac){ tlSync('sudan',frac);
  const t=sudanT0+(sudanT1-sudanT0)*frac;
  let current=null;
  SUDAN_EVENTS.forEach((ev,i)=>{
    const on=Date.parse(ev.date)<=t;
    if(on) current=ev;
    if(sudanMarkers[i]){ const el=sudanMarkers[i].getElement();
      if(el){ el.style.display=on?'':'none'; el.classList.toggle('old', on && ev!==current); } }
  });
  /* Occupation colour phases */
  const phase = (name,style)=>{ const l=sudanControlLayers[name]; if(l) l.setStyle(style); };
  const rsf={color:'#ff4040',weight:4,opacity:1,fillColor:'#ff1a1a',fillOpacity:.68};
  const rsfLight={color:'#ff4040',weight:3,opacity:.95,fillColor:'#ff1a1a',fillOpacity:.30};
  const saf={color:'#00f0ff',weight:4,opacity:1,fillColor:'#00cfff',fillOpacity:.58};
  const none={color:'#ff2d2d',weight:0,fillOpacity:0};
  phase('khartoum', t<Date.parse('2025-03-25') ? rsf : saf);
  phase('darfur', t<Date.parse('2023-11-04') ? rsfLight : rsf);
  phase('gezira', t<Date.parse('2023-12-18') ? none : (t<Date.parse('2025-03-25') ? rsf : saf));
  phase('kordofan', t<Date.parse('2026-01-01') ? rsfLight : rsf);
  phase('east', saf); /* army holds north/east; Gedaref hotspot is a marker only, control unconfirmed */
  $('sudanDate').textContent=new Date(t).toISOString().slice(0,10);
  $('sudanEventLabel').innerHTML=current
    ? `${current.icon} <b>${current.city}</b> · ${current.date} — ${current.label} · <a href="${current.src}" target="_blank" rel="noopener noreferrer">${current.srcName} ↗</a>`
    : 'Press play — the story starts in April 2023.';
  $('sudanScrub').value=Math.round(frac*TL_SCRUB_MAX);
}
function sudanTogglePlay(){ tlToggle('sudan'); }
function sudanStop(){ tlStop('sudan'); sudanPlaying=false; clearInterval(sudanTimer); const b=$('sudanPlay'); if(b)b.textContent='▶'; }
async function openSudanMap(){
  if(sudanMapOpen || focusId!=='sudan' || customFocus) return;
  sudanMapOpen=true;
  try{ await loadCubaMapLib(); }catch(err){ sudanMapOpen=false; return; }
  if(focusId!=='sudan'){ sudanMapOpen=false; return; }
  $('sudanMapWrap').hidden=false; syncDetailMapHint();
  if(!sudanMap){
    const bounds=L.latLngBounds([8.0,20.0],[23.5,40.0]); /* Sudan fills the frame, neighbors at edges */
    sudanMap=L.map('sudanMap',{zoomControl:true,zoomSnap:.25,minZoom:4,maxZoom:15,maxBounds:bounds.pad(1.2),maxBoundsViscosity:0.85});
    sudanMap.createPane('sudanControlPane'); sudanMap.getPane('sudanControlPane').style.zIndex=650;
    sudanMap.createPane('sudanMarkerPane'); sudanMap.getPane('sudanMarkerPane').style.zIndex=700;
    const sudanRenderer=L.svg({pane:'sudanControlPane',padding:0.5});
    const sudanTiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(sudanMap);
    let sudanTileErr=0; sudanTiles.on('tileerror',()=>{ if(++sudanTileErr===3){ sudanMap.removeLayer(sudanTiles);
      L.tileLayer('https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors &copy; CARTO'}).addTo(sudanMap); } });
    ['Egypt','Libya','Chad','Central African Republic','S. Sudan','Ethiopia','Eritrea'].forEach(name=>{
      const f=countries.find(x=>countryName(x)===name); if(!f) return;
      L.geoJSON(f,{renderer:sudanRenderer,style:{color:'#7df9ff',weight:2.5,opacity:.95,fillColor:'#00f0ff',fillOpacity:0.05}}).addTo(sudanMap);
    });
    [['🇪🇬 Egypt',26.8,30.8],['🇹🇩 Chad — Khartoum accuses it of backing RSF; Chad denies',15.0,18.7],['🇪🇹 Ethiopia — “aggressor state” claim, denied',9.1,40.5],['🇪🇷 Eritrea',15.3,38.9],['South Sudan',7.9,30.0]].forEach(([label,lat,lng])=>{
      L.marker([lat,lng],{interactive:false,pane:'sudanMarkerPane',icon:L.divIcon({className:'regionLabel',iconSize:[320,24],iconAnchor:[160,12],html:`<span>${label}</span>`})}).addTo(sudanMap);
    });
    const sudan=countries.find(f=>countryName(f)==='Sudan');
    if(sudan) L.geoJSON(sudan,{renderer:sudanRenderer,style:{color:'#ffd700',weight:5,opacity:1,fillColor:'#ffd700',fillOpacity:0.08}}).addTo(sudanMap);
    for(const [name,coords] of Object.entries(SUDAN_REGIONS))
      sudanControlLayers[name]=L.polygon(coords,{renderer:sudanRenderer,interactive:false,className:'sudanControl'}).addTo(sudanMap);
    [['🔴 RSF',13.6,24.8,'rsfZoneLabel'],['🔵 ARMY',16.8,35.8,'safZoneLabel']].forEach(([label,lat,lng,cls])=>{
      L.marker([lat,lng],{interactive:false,pane:'sudanMarkerPane',zIndexOffset:900,icon:L.divIcon({className:cls,iconSize:[180,40],iconAnchor:[90,20],html:`<span>${label}</span>`})}).addTo(sudanMap);
    });
    sudanMarkers=SUDAN_EVENTS.map(ev=>{
      const icon=L.divIcon({className:'sudanEventIcon',iconSize:[170,84],iconAnchor:[85,72],
        html:`<span class="ring"></span><span class="weapon">${ev.icon}</span><span class="boom">💥</span><span class="tag">${ev.city} · ${ev.date}</span>`});
      return L.marker([ev.lat,ev.lng],{icon,interactive:false,pane:'sudanMarkerPane',zIndexOffset:1000}).addTo(sudanMap);
    });
    $('sudanTicks').innerHTML=SUDAN_EVENTS.map(ev=>
      `<i style="left:${((Date.parse(ev.date)-sudanT0)/(sudanT1-sudanT0)*100).toFixed(2)}%" title="${ev.date} ${ev.city}"></i>`).join('');
    wireTimeline('sudan',{events:SUDAN_EVENTS,t0:sudanT0,t1:sudanT1,setTime:sudanSetTime,getMap:()=>sudanMap,zoom:6,duration:12,syncPlaying:v=>{sudanPlaying=v;}});
    sudanMap.on('zoomend',()=>{ if(sudanMap.getZoom()<=4) closeSudanMap(); });
  }
  /* Every open restarts visibly: Sudan fills frame, timeline from 2023 */
  sudanStop(); $('sudanScrub').value=0; sudanSetTime(0);
  const sudanView=()=>{ sudanMap.invalidateSize();
    const bar=$('sudanTimeline').getBoundingClientRect().height||0;
    sudanMap.fitBounds([[9.5,21.5],[22.5,38.8]],{animate:false,paddingTopLeft:[10,10],paddingBottomRight:[10,bar+16]}); };
  sudanView(); setTimeout(sudanView,80); setTimeout(sudanView,450);
  setTimeout(()=>{ if(sudanMapOpen && !sudanPlaying) sudanTogglePlay(); },500);
  wakeUI();
}
function closeSudanMap(){
  if(!sudanMapOpen) return;
  sudanStop(); sudanMapOpen=false; $('sudanMapWrap').hidden=true; syncDetailMapHint();
  altitude=1.45; globe.pointOfView({lat:15,lng:30,altitude:1.45},0); wakeUI();
}
function maybeSudanMap(){
  if(focusId==='sudan' && !customFocus && altitude<0.62) openSudanMap();
  else if(sudanMapOpen && focusId!=='sudan') closeSudanMap();
}


/* Ukraine occupation timeline map: dated snapshots, not a daily map.
   Gold border is always the whole legal Ukraine incl. Crimea and Donbas,
   drawn on top of every layer; occupied/contested layers sit inside it.
   Hatch = occupied / outside Kyiv control since 2014, solid red =
   occupied since 2022, yellow dashed = contested / sources disagree.
   Polygons are generated from VIINA 2.0 clean columns only (never the
   aggregate status, never DeepStateMap/ISW columns) and lazy-loaded
   from ukraine-data.js. Schematic, approx. — not a surveyed front line. */
const UKRAINE_SRC_VIINA='https://github.com/zhukovyuri/VIINA';
const UKRAINE_SRC_ODBL='https://opendatacommons.org/licenses/odbl/1-0/';
const UKRAINE_SRC_DONBAS='https://commons.wikimedia.org/wiki/File:Donbas_(2015%E2%80%932022).svg';
const UKRAINE_SRC_DEEPSTATE='https://deepstatemap.live/';
const UKRAINE_SNAPSHOTS=[
 {date:'2014-01-31',city:'Ukraine',lat:49.0,lng:32.0,icon:'🛡️',label:'Before the occupation — all of legal Ukraine under Kyiv',note:'Crimea and Donbas are inside the gold legal border.',since2014:[]},
 {date:'2014-03-18',city:'Crimea',lat:45.3,lng:34.4,icon:'🛡️',label:'Crimea occupied and annexed by Russia',note:'The hatched part starts here and stays hatched in every later picture.',since2014:['crimea']},
 {date:'2015-02-18',city:'Donbas',lat:48.3,lng:38.4,icon:'🛡️',label:'Crimea + part of Donbas outside Kyiv’s control',note:'After Debaltseve / Minsk II. The Donbas part was separatist-controlled, shown in the since-2014 layer.',since2014:['crimea','donbas']},
 {date:'2022-02-23',city:'Ukraine',lat:49.0,lng:32.0,icon:'🛡️',label:'Day before the full invasion',note:'Still Crimea + part of Donbas. Nothing new yet.',since2014:['crimea','donbas','other']},
 {date:'2022-03-31',city:'Kyiv',lat:50.45,lng:30.52,icon:'💥',label:'Biggest push of the full invasion — north, east and south',note:'Kyiv was not taken. Mariupol was besieged, shown contested.',since2014:['crimea','donbas','other']},
 {date:'2022-05-20',city:'Mariupol',lat:47.10,lng:37.55,icon:'🛡️',label:'Russia pushed back from Kyiv; Mariupol has fallen',note:'The north is blue again — back under Ukrainian control.',since2014:['crimea','donbas','other']},
 {date:'2022-10-01',city:'Kharkiv',lat:49.99,lng:36.23,icon:'🛡️',label:'Kharkiv region liberated',note:'After the Kharkiv counteroffensive and the liberation of Lyman. Kharkiv city stays blue.',since2014:['crimea','donbas','other']},
 {date:'2022-11-11',city:'Kherson',lat:46.64,lng:32.62,icon:'🛡️',label:'Kherson liberated',note:'Ukraine retakes Kherson city and the west bank of the Dnipro.',since2014:['crimea','donbas','other']},
 {date:'2023-12-31',city:'Ukraine',lat:49.0,lng:32.0,icon:'🛡️',label:'Front line mostly stuck after the 2023 counteroffensive',note:'East and south still occupied; Crimea and part of Donbas still hatched since 2014.',since2014:['crimea','donbas','other']},
 {date:'2024-12-31',city:'Ukraine',lat:49.0,lng:32.0,icon:'🛡️',label:'East and south still occupied at the end of 2024',note:'Crimea and part of Donbas still hatched since 2014.',since2014:['crimea','donbas','other']},
 {date:'2025-12-31',city:'Ukraine',lat:49.0,lng:32.0,icon:'🛡️',label:'East and south still occupied at the end of 2025',note:'Crimea and part of Donbas still hatched since 2014.',since2014:['crimea','donbas','other']},
 {date:'2026-12-31',city:'Ukraine',lat:49.0,lng:32.0,icon:'🛡️',label:'Latest snapshot — east and south still occupied',note:'Yellow areas, including along the northern border and at Kherson, are where the clean sources disagree — that is not a new northern push, and Kherson has not fallen again: it was liberated on 2022-11-11, and this does not mean fighting there has restarted.',since2014:['crimea','donbas','other']}
];
const UKRAINE_EVENTS=UKRAINE_SNAPSHOTS.map(s=>({date:s.date,lat:s.lat,lng:s.lng,icon:s.icon,city:s.city,label:s.label,src:UKRAINE_SRC_VIINA,srcName:'VIINA 2.0'}));
let ukraineIndex=UKRAINE_SNAPSHOTS.length-1, ukraineFlashTimer=null;
function ukraineSourceHtml(snap){
  const geo=(window.UKRAINE_GEO&&window.UKRAINE_GEO.snapshots[snap.date])||null;
  const pre='<a href="'+UKRAINE_SRC_DONBAS+'" target="_blank" rel="noopener noreferrer">Donbas (2015–2022), Goran_tek-en, Wikimedia Commons, CC BY-SA 4.0 ↗</a> (contains OpenStreetMap data, ODbL); Crimea is an own simplified schematic, not traced from the Nahabino file.';
  if(snap.date<'2022-02-23')
    return 'Source: '+pre+' Snapshot '+snap.date+'. Schematic, approx.';
  let viina='Source: <a href="'+UKRAINE_SRC_VIINA+'" target="_blank" rel="noopener noreferrer">VIINA 2.0 (Zhukov &amp; Ayers) ↗</a>, snapshot '+snap.date+'. Contains information from VIINA, made available under the <a href="'+UKRAINE_SRC_ODBL+'" target="_blank" rel="noopener noreferrer">Open Database License (ODbL) ↗</a>; the adapted snapshot database is offered under ODbL (share-alike). Schematic, approx.';
  if(geo && !geo.has_ucm_column)
    viina+=' The '+snap.date.slice(0,4)+' VIINA file has no UAControlMap column, so this rests on the single clean Wikipedia-control column; disagreement with the event-boosted column is counted as approx.';
  else if(geo)
    viina+=' Where the clean source columns disagree, the area is shown contested/approx.';
  if(snap.date==='2026-12-31')
    viina+=' 2026 is the first snapshot with the UAControlMap column, so some places move from red to yellow only because the sources now disagree. The colour change from 2025 is partly a change in how the sources are counted, not only a change on the ground.';
  else if(!geo)
    viina+=' Polygons for this date are still being generated from the clean VIINA columns.';
  viina+=' <a href="'+UKRAINE_SRC_DEEPSTATE+'" target="_blank" rel="noopener noreferrer">DeepStateMap ↗</a> is only an external reference, nothing copied from it.';
  return snap.date==='2022-02-23' ? viina+'<br>Pre-2022 reference: '+pre : viina;
}
function ukraineClaimHtml(snap){
  const tail=' Ukraine and most UN member states do not recognise those annexations. The gold border is Ukraine\'s internationally recognised territory; the colours show who controls the ground in the sources, not legal status.';
  if(snap.date>='2022-10-01')
    return 'Russia claims Crimea (annexed 2014) and the Donetsk, Luhansk, Zaporizhzhia and Kherson oblasts (annexed 2022) as Russian territory.'+tail;
  if(snap.date>='2014-03-18')
    return 'Russia claims Crimea (annexed 2014) as Russian territory.'+tail;
  return 'The gold border is Ukraine\'s internationally recognised territory, including Crimea and Donbas; the colours show who controls the ground in the sources, not legal status.';
}
function ukraineGeoLayers(snap){
  const g=window.UKRAINE_GEO; if(!g) return {old:[],occ:[],cont:[]};
  const old=snap.since2014.map(k=>g.since_2014[k]).filter(Boolean);
  const d=g.snapshots[snap.date];
  return {old, occ:d?[d.occupied_since_2022]:[], cont:d?[d.contested]:[]};
}
/* Gold border + clip: the gold outline layer is brought to front on every
   snapshot, and occupied/contested/flash SVG paths get a clipPath copied
   from the legal-Ukraine path. The clip is visual only — the underlying
   polygon data is unchanged and can extend ~one grid cell past the border;
   nothing of it is drawn outside the gold border. */
function ukraineApplySvgFx(){
  if(!ukraineMap || !ukraineRenderer) return;
  const svg=ukraineRenderer._container; if(!svg) return;
  const NS='http://www.w3.org/2000/svg';
  let defs=svg.querySelector('defs.ukraineDefs');
  if(!defs){
    defs=document.createElementNS(NS,'defs'); defs.setAttribute('class','ukraineDefs');
    defs.innerHTML='<pattern id="ukraineHatch2014" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="20" fill="#7f1d1d"></rect><rect width="8" height="20" fill="#ef4444"></rect></pattern>'
      +'<clipPath id="ukraineLegalClip"><path d=""></path></clipPath>';
    svg.insertBefore(defs,svg.firstChild);
  }
  const legalEl=ukraineLegalLayer && ukraineLegalLayer.getElement && ukraineLegalLayer.getElement();
  const clipPath=defs.querySelector('#ukraineLegalClip path');
  if(legalEl && clipPath) clipPath.setAttribute('d',legalEl.getAttribute('d')||'');
  const paint=(layer,hatch)=>{
    const el=layer && layer.getElement && layer.getElement(); if(!el) return;
    el.setAttribute('clip-path','url(#ukraineLegalClip)');
    if(hatch){ el.setAttribute('fill','url(#ukraineHatch2014)'); el.setAttribute('fill-opacity','0.92'); }
  };
  ukraineOldLayers.forEach(l=>paint(l,true));
  ukraineOccLayers.forEach(l=>paint(l,false));
  ukraineContLayers.forEach(l=>paint(l,false));
  ukraineFlashLayers.forEach(l=>paint(l,false));
}
function ukraineClearLayers(){
  [ukraineOldLayers,ukraineOccLayers,ukraineContLayers,ukraineFlashLayers].forEach(list=>{
    list.forEach(l=>{ if(ukraineMap) ukraineMap.removeLayer(l); }); list.length=0;
  });
  clearInterval(ukraineFlashTimer);
}
function ukraineSetSnapshot(i,flashFrom){
  ukraineIndex=Math.max(0,Math.min(UKRAINE_SNAPSHOTS.length-1,i));
  const snap=UKRAINE_SNAPSHOTS[ukraineIndex];
  $('ukraineDate').textContent=snap.date;
  $('ukraineSnapshotLabel').innerHTML='<b>'+snap.date+'</b> — '+snap.label+'<span class="ukrNote">'+snap.note+'</span>';
  $('ukraineSource').innerHTML=ukraineSourceHtml(snap);
  $('ukraineClaim').textContent=ukraineClaimHtml(snap);
  $('ukraineScrub').value=ukraineIndex;
  if(!ukraineMap) return;
  const prev=(flashFrom!==undefined && flashFrom!==null && flashFrom!==ukraineIndex)
    ? ukraineGeoLayers(UKRAINE_SNAPSHOTS[flashFrom]) : null;
  ukraineClearLayers();
  const {old,occ,cont}=ukraineGeoLayers(snap);
  const add=(geoms,style,list)=>geoms.forEach(geom=>{
    if(!geom || !geom.coordinates || !geom.coordinates.length) return;
    list.push(L.geoJSON({type:'Feature',geometry:geom,properties:{}},{renderer:ukraineRenderer,interactive:false,style}).addTo(ukraineMap));
  });
  add(occ,{color:'#fca5a5',weight:2,opacity:1,fillColor:'#dc2626',fillOpacity:.72},ukraineOccLayers);
  add(old,{color:'#ff5a5a',weight:2.5,opacity:1,fillColor:'#7f1d1d',fillOpacity:.92},ukraineOldLayers);
  add(cont,{color:'#fde047',weight:3,opacity:1,dashArray:'9 7',fillColor:'#facc15',fillOpacity:.30},ukraineContLayers);
  if(prev){ /* flash of the previous red shape, only while playing */
    add([...prev.occ,...prev.cont],{color:'#ffffff',weight:3,opacity:1,fillColor:'#fef08a',fillOpacity:.85},ukraineFlashLayers);
    let op=.85;
    ukraineFlashTimer=setInterval(()=>{
      op-=.12;
      ukraineFlashLayers.forEach(l=>l.setStyle({fillOpacity:Math.max(op,0),opacity:Math.max(op,0)}));
      if(op<=0){ clearInterval(ukraineFlashTimer);
        ukraineFlashLayers.forEach(l=>ukraineMap.removeLayer(l)); ukraineFlashLayers.length=0; }
    },90);
  }
  if(ukraineGoldLayer) ukraineGoldLayer.bringToFront();
  ukraineApplySvgFx();
  requestAnimationFrame(ukraineApplySvgFx);
}
function ukraineStop(){ ukrainePlaying=false; clearInterval(ukraineTimer); const b=$('ukrainePlay'); if(b)b.textContent='▶'; }
function ukraineTogglePlay(){
  if(ukrainePlaying){ ukraineStop(); return; }
  ukrainePlaying=true; $('ukrainePlay').textContent='⏸';
  if(ukraineIndex>=UKRAINE_SNAPSHOTS.length-1) ukraineSetSnapshot(0);
  clearInterval(ukraineTimer);
  ukraineTimer=setInterval(()=>{
    if(ukraineIndex>=UKRAINE_SNAPSHOTS.length-1){ ukraineStop(); return; }
    const from=ukraineIndex; ukraineSetSnapshot(ukraineIndex+1,from);
    if(ukraineIndex>=UKRAINE_SNAPSHOTS.length-1) ukraineStop();
  },1700);
}
async function openUkraineMap(){
  if(ukraineMapOpen || focusId!=='ukraine' || customFocus) return;
  ukraineMapOpen=true;
  try{
    await loadCubaMapLib();
    if(!window.UKRAINE_GEO) await loadScriptOnce('ukraine-data.js?v=20270102-ukraine-v1');
  }catch(err){ ukraineMapOpen=false; return; }
  if(focusId!=='ukraine'){ ukraineMapOpen=false; return; }
  $('ukraineMapWrap').hidden=false; syncDetailMapHint();
  if(!ukraineMap){
    const bounds=L.latLngBounds([43.8,21.8],[52.6,40.6]); /* whole legal Ukraine fills the frame */
    ukraineMap=L.map('ukraineMap',{zoomControl:true,zoomSnap:.25,minZoom:5,maxZoom:15,maxBounds:bounds.pad(0.25),maxBoundsViscosity:0.85});
    ukraineRenderer=L.svg({padding:0.5});
    const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(ukraineMap);
    let tileErr=0; tiles.on('tileerror',()=>{ if(++tileErr===3){ ukraineMap.removeLayer(tiles);
      L.tileLayer('https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors &copy; CARTO'}).addTo(ukraineMap); } });
    ['Poland','Slovakia','Hungary','Romania','Moldova','Belarus','Russia'].forEach(name=>{
      const f=countries.find(x=>countryName(x)===name); if(!f) return;
      L.geoJSON(f,{renderer:ukraineRenderer,interactive:false,style:{color:'#7df9ff',weight:2.5,opacity:.95,fillColor:'#00f0ff',fillOpacity:0.05}}).addTo(ukraineMap);
    });
    [['🇵🇱 Poland',52.1,19.4],['🇧🇾 Belarus',53.5,28.0],['🇷🇺 Russia',53.2,38.5],['🇷🇴 Romania',45.9,25.0],['🇲🇩 Moldova',47.3,28.4]].forEach(([label,lat,lng])=>{
      L.marker([lat,lng],{interactive:false,icon:L.divIcon({className:'regionLabel',iconSize:[220,24],iconAnchor:[110,12],html:'<span>'+label+'</span>'})}).addTo(ukraineMap);
    });
    const ukraine=countries.find(f=>countryName(f)==='Ukraine');
    if(ukraine){
      ukraineLegalLayer=L.geoJSON(ukraine,{renderer:ukraineRenderer,interactive:false,
        style:{color:'#ffd700',weight:2,opacity:.9,fillColor:'#0b4f7c',fillOpacity:.72}}).addTo(ukraineMap);
    }
    [['CRIMEA',45.15,34.3],['DONBAS',48.35,38.4]].forEach(([label,lat,lng])=>{
      L.marker([lat,lng],{interactive:false,zIndexOffset:900,icon:L.divIcon({className:'ukraineZoneLabel',iconSize:[180,34],iconAnchor:[90,17],html:'<span>'+label+'</span>'})}).addTo(ukraineMap);
    });
    /* City markers sit in the marker pane, above every snapshot layer.
       Ukrainian-controlled cities get a clear blue halo + blue label so a
       red edge touching the dot never reads as "the city has fallen"
       (Kyiv Mar 2022, Kharkiv May 2022, Kherson 2023/2026 — Clippy review).
       Mariupol/Donetsk keep a dark label with no blue halo: they are inside
       the occupied/hatch layers and must not read as Ukrainian-held. */
    [['Kyiv',50.45,30.52,true],['Kharkiv',49.99,36.23,true],['Odesa',46.48,30.72,true],['Kherson',46.64,32.62,true],['Mariupol',47.10,37.55,false],['Donetsk',48.00,37.80,false]].forEach(([label,lat,lng,uaHeld])=>{
      const html='<span class="ukraineCityHalo'+(uaHeld?' ua':' occ')+'"></span>'
        +'<span class="ukraineCityDot'+(uaHeld?' ua':' occ')+'"></span>'
        +'<span class="ukraineCityName'+(uaHeld?' ua':' occ')+'">'+label+'</span>';
      L.marker([lat,lng],{interactive:false,zIndexOffset:1000,icon:L.divIcon({className:'ukraineCityLabel',iconSize:[170,44],iconAnchor:[22,22],html})}).addTo(ukraineMap);
    });
    if(ukraine){
      ukraineGoldLayer=L.geoJSON(ukraine,{renderer:ukraineRenderer,interactive:false,
        style:{color:'#ffd700',weight:5,opacity:1,fill:false}}).addTo(ukraineMap);
    }
    $('ukraineTicks').innerHTML=UKRAINE_SNAPSHOTS.map((s,i)=>
      '<i style="left:'+(i/(UKRAINE_SNAPSHOTS.length-1)*100).toFixed(2)+'%" title="'+s.date+'"></i>').join('');
    $('ukraineScrub').addEventListener('input',ev=>{ ukraineStop(); ukraineSetSnapshot(+ev.target.value); });
    $('ukrainePlay').onclick=()=>ukraineTogglePlay();
    $('ukrainePrev').onclick=()=>{ ukraineStop(); ukraineSetSnapshot((ukraineIndex+UKRAINE_SNAPSHOTS.length-1)%UKRAINE_SNAPSHOTS.length); };
    $('ukraineNext').onclick=()=>{ ukraineStop(); ukraineSetSnapshot((ukraineIndex+1)%UKRAINE_SNAPSHOTS.length); };
    ukraineMap.on('zoomend moveend',()=>{ ukraineApplySvgFx();
      if(ukraineMap.getZoom()<=4) closeUkraineMap(); });
  }
  ukraineStop(); ukraineSetSnapshot(ukraineIndex);
  const view=()=>{ ukraineMap.invalidateSize(); ukraineMap.fitBounds([[44.0,22.0],[52.4,40.3]],{animate:false,padding:[8,8]}); ukraineApplySvgFx(); };
  view(); setTimeout(view,80); setTimeout(view,450);
  wakeUI();
}
function closeUkraineMap(){
  if(!ukraineMapOpen) return;
  ukraineStop(); ukraineMapOpen=false; $('ukraineMapWrap').hidden=true; syncDetailMapHint();
  altitude=1.45; globe.pointOfView({lat:49,lng:32,altitude:1.45},0); wakeUI();
}
function maybeUkraineMap(){
  if(focusId==='ukraine' && !customFocus && altitude<0.62) openUkraineMap();
  else if(ukraineMapOpen && focusId!=='ukraine') closeUkraineMap();
}


/* Russia detailed map (Bo, 2 Jan 2027, TEST site first): Ukrainian
   drone/missile/sea-drone attacks inside Russia and on Russian forces
   in Crimea/Black Sea -- refineries, air bases, Crimean bridge, Moskva.
   City-level points; disputed claims say who claims what. Event-paced
   timeline like Ukraine so there is no long empty walk. */
const RU_SRC_ATTACKS='https://en.wikipedia.org/wiki/Attacks_in_Russia_during_the_Russo-Ukrainian_War';
const RU_SRC_MOSKVA='https://en.wikipedia.org/wiki/Sinking_of_Moskva';
const RU_SRC_ENGELS='https://www.digbycourier.ca/russian-base-bombed-after-deep-penetration-by-ukrainian-drone/';
const RU_SRC_PSKOV='https://www.marinecorpstimes.com/news/your-marine-corps/2023/08/30/russia-says-ukraine-drone-attack-reaches-deep-into-its-territory/';
const RU_SRC_SEV='https://www.osw.waw.pl/en/publikacje/analyses/2023-09-15/ukraine-attacks-black-sea-fleet-day-568-war';
const RU_SRC_REFINERY='https://www.oxfordenergy.org/wpcms/wp-content/uploads/2024/04/Russian-Oil-Refining-in-the-Crosshairs.pdf';
const RU_SRC_RYAZAN='https://www.mtdesk.co/app/blog/detail/Forex-trading-idea/2024-03-13-blog-10852-Ukrainian-drones-damage-Russian-oil-refineries-in-second-day-of-attacks';
const RU_SRC_SPIDER='https://en.wikipedia.org/wiki/May_2025_mass_attack_on_Russian_air_bases';
const RU_SRC_2026='https://intelmap.io/en/analysis/refinery-strikes-satellite-images';
const RU_SRC_2026B='https://orteliana.com/articles/russian-refinery-attacks-satellite-heat/';
const RUSSIA_EVENTS=[
 {date:'2022-04-01',lat:50.60,lng:36.58,icon:'✈',city:'Belgorod',label:'Russia says Ukrainian helicopters set a fuel depot on fire — first reported Ukrainian air attack inside Russia',src:RU_SRC_ATTACKS,srcName:'Attacks timeline'},
 {date:'2022-04-14',lat:45.20,lng:32.80,icon:'🚀',city:'Moskva · Black Sea',label:'Cruiser Moskva, flagship of the Black Sea Fleet, sinks after Ukraine says two Neptune missiles hit it',src:RU_SRC_MOSKVA,srcName:'Moskva'},
 {date:'2022-08-09',lat:45.09,lng:33.59,icon:'💥',city:'Saky air base · Crimea',label:'Explosions wreck Russian warplanes at Saky air base in annexed Crimea',src:RU_SRC_ATTACKS,srcName:'Attacks timeline'},
 {date:'2022-10-08',lat:45.31,lng:36.51,icon:'💥',city:'Crimean bridge',label:'Explosion breaks the road and rail bridge from Russia to Crimea',src:RU_SRC_ATTACKS,srcName:'Attacks timeline'},
 {date:'2022-10-29',lat:44.62,lng:33.52,icon:'🌊',city:'Sevastopol',label:'Sea and air drones attack the Black Sea Fleet in Sevastopol harbour',src:RU_SRC_ATTACKS,srcName:'Attacks timeline'},
 {date:'2022-12-05',lat:51.48,lng:46.21,icon:'✈',city:'Engels air base',label:'Drones reach Engels strategic bomber base deep inside Russia — Dyagilevo hit the same day',src:RU_SRC_ENGELS,srcName:'Reuters'},
 {date:'2023-07-17',lat:45.31,lng:36.51,icon:'🌊',city:'Crimean bridge',label:'Sea drones hit the Crimean bridge again, road spans damaged',src:RU_SRC_ATTACKS,srcName:'Attacks timeline'},
 {date:'2023-08-04',lat:44.72,lng:37.77,icon:'🌊',city:'Novorossiysk',label:'Sea drone reaches Novorossiysk port and holes the landing ship Olenegorsky Gornyak',src:RU_SRC_ATTACKS,srcName:'Attacks timeline'},
 {date:'2023-08-30',lat:57.78,lng:28.40,icon:'✈',city:'Pskov air base',label:'Drone wave destroys and damages Il-76 transport planes near the Estonian border',src:RU_SRC_PSKOV,srcName:'AP'},
 {date:'2023-09-13',lat:44.62,lng:33.52,icon:'🚀',city:'Sevastopol dry dock',label:'Cruise missiles seriously damage landing ship Minsk and submarine Rostov-on-Don in dry dock',src:RU_SRC_SEV,srcName:'OSW'},
 {date:'2024-01-21',lat:59.66,lng:28.43,icon:'🔥',city:'Ust-Luga terminal',label:'Drone fire halts the Ust-Luga gas terminal on the Baltic — refinery campaign begins',src:RU_SRC_REFINERY,srcName:'Oxford Energy'},
 {date:'2024-01-25',lat:44.10,lng:39.07,icon:'🔥',city:'Tuapse refinery',label:'Drone attack damages the Tuapse refinery on the Black Sea, plant stops',src:RU_SRC_REFINERY,srcName:'Oxford Energy'},
 {date:'2024-03-13',lat:54.63,lng:39.74,icon:'🔥',city:'Ryazan refinery',label:'Drones set Rosneft’s Ryazan refinery on fire; two refining units shut down',src:RU_SRC_RYAZAN,srcName:'Reuters'},
 {date:'2024-04-02',lat:55.86,lng:52.05,icon:'🔥',city:'Alabuga · Tatarstan',label:'Drones fly about 1,200 km to Tatarstan — Shahed drone plant zone and refinery attacked',src:RU_SRC_REFINERY,srcName:'Oxford Energy'},
 {date:'2024-05-09',lat:53.36,lng:55.93,icon:'🔥',city:'Salavat refinery',label:'Drone reaches Salavat refinery about 1,500 km away in Bashkortostan',src:RU_SRC_ATTACKS,srcName:'Attacks timeline'},
 {date:'2025-06-01',lat:52.92,lng:103.57,icon:'✈',city:'Belaya · Spiderweb',label:'Operation Spiderweb: truck-launched drones hit bombers at five air bases, as far as Siberia',src:RU_SRC_SPIDER,srcName:'Spiderweb'},
 {date:'2026-06-18',lat:55.65,lng:37.79,icon:'🔥',city:'Moscow refinery',label:'Ukrainian drones set the Moscow refinery in Kapotnya on fire, as reported',src:RU_SRC_2026,srcName:'IntelMap'},
 {date:'2026-12-17',lat:54.63,lng:39.74,icon:'🔥',city:'Ryazan refinery',label:'Ryazan refinery hit again in the late-2026 refinery campaign, most capacity reported idle',src:RU_SRC_2026B,srcName:'Refinery list'}
];
const russiaT0=Date.parse(RUSSIA_EVENTS[0].date), russiaT1=Date.parse('2026-12-31');
const russiaSeg=RUSSIA_EVENTS.length;
function russiaFracToTime(frac){
  const x=Math.min(russiaSeg-0.0001,Math.max(0,frac*russiaSeg)), i=Math.floor(x), f=x-i;
  const a=Date.parse(RUSSIA_EVENTS[i].date);
  const b=i+1<russiaSeg?Date.parse(RUSSIA_EVENTS[i+1].date):russiaT1;
  return a+(b-a)*f;
}
function russiaTimeToFrac(t){
  if(t<=russiaT0) return 0; if(t>=russiaT1) return 1;
  for(let i=0;i<russiaSeg;i++){
    const a=Date.parse(RUSSIA_EVENTS[i].date);
    const b=i+1<russiaSeg?Date.parse(RUSSIA_EVENTS[i+1].date):russiaT1;
    if(t<b) return (i+(t-a)/(b-a))/russiaSeg;
  }
  return 1;
}
function russiaSetTime(frac){ tlSync('russia',frac);
  const t=russiaFracToTime(frac);
  let current=null;
  RUSSIA_EVENTS.forEach((ev,i)=>{
    const on=Date.parse(ev.date)<=t;
    if(on) current=ev;
    if(russiaMarkers[i]){ const el=russiaMarkers[i].getElement();
      if(el){ el.style.display=''; el.classList.toggle('old', on && ev!==current);
        el.classList.toggle('future', !on); el.classList.toggle('current', ev===current); } }
  });
  $('russiaDate').textContent=new Date(t).toISOString().slice(0,10);
  $('russiaEventLabel').innerHTML=current
    ? `${current.icon} <b>${current.city}</b> · ${current.date} — ${current.label} · <a href="${current.src}" target="_blank" rel="noopener noreferrer">${current.srcName} ↗</a>`
    : 'Press play — Ukrainian attacks inside Russia, from 2022.';
  $('russiaScrub').value=Math.round(frac*TL_SCRUB_MAX);
}
function russiaTogglePlay(){ tlToggle('russia'); }
function russiaStop(){ tlStop('russia'); russiaPlaying=false; clearInterval(russiaTimer); const b=$('russiaPlay'); if(b)b.textContent='▶'; }
async function openRussiaMap(){
  if(russiaMapOpen || focusId!=='russia' || customFocus) return;
  russiaMapOpen=true;
  try{ await loadCubaMapLib(); }catch(err){ russiaMapOpen=false; return; }
  if(focusId!=='russia'){ russiaMapOpen=false; return; }
  $('russiaMapWrap').hidden=false; syncDetailMapHint();
  if(!russiaMap){
    russiaMap=L.map('russiaMap',{center:[52,42],zoom:5,zoomControl:true,zoomSnap:.25,minZoom:3,maxZoom:15});
    const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(russiaMap);
    let tileErr=0; tiles.on('tileerror',()=>{ if(++tileErr===3){ russiaMap.removeLayer(tiles);
      L.tileLayer('https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors &copy; CARTO'}).addTo(russiaMap); } });
    ['Ukraine','Belarus','Estonia','Latvia','Finland','Kazakhstan'].forEach(name=>{
      const f=countries.find(x=>countryName(x)===name); if(!f) return;
      L.geoJSON(f,{style:{color:'#7df9ff',weight:2.5,opacity:.95,fillColor:'#00f0ff',fillOpacity:0.05}}).addTo(russiaMap);
    });
    [['🇺🇦 Ukraine',49.0,31.5],['🇧🇾 Belarus',53.7,28.0],['Black Sea',43.2,34.5],['Crimea',45.3,34.4],['🇷🇺 RUSSIA',58.5,52.0]].forEach(([label,lat,lng])=>{
      L.marker([lat,lng],{interactive:false,icon:L.divIcon({className:'regionLabel',iconSize:[220,24],iconAnchor:[110,12],html:`<span>${label}</span>`})}).addTo(russiaMap);
    });
    const russia=countries.find(f=>countryName(f)==='Russia');
    if(russia){ L.geoJSON(russia,{style:{color:'#ffd700',weight:0,fillColor:'#ffd700',fillOpacity:0.07}}).addTo(russiaMap);
      L.geoJSON(russia,{style:{color:'#ffd700',weight:4,opacity:1,fillColor:'#ffd700',fillOpacity:0}}).addTo(russiaMap); }
    russiaMarkers=RUSSIA_EVENTS.map(ev=>{
      const icon=L.divIcon({className:'russiaEventIcon',iconSize:[190,84],iconAnchor:[95,72],
        html:`<span class="ring"></span><span class="weapon">${ev.icon}</span><span class="boom">💥</span><span class="tag">${ev.city} · ${ev.date}</span>`});
      return L.marker([ev.lat,ev.lng],{icon,interactive:false,zIndexOffset:1000}).addTo(russiaMap);
    });
    $('russiaTicks').innerHTML=RUSSIA_EVENTS.map((ev,i)=>
      `<i style="left:${(i/russiaSeg*100).toFixed(2)}%" title="${ev.date} ${ev.city}"></i>`).join('');
    wireTimeline('russia',{events:RUSSIA_EVENTS,t0:russiaT0,t1:russiaT1,setTime:russiaSetTime,getMap:()=>russiaMap,zoom:6,duration:24,fracToTime:russiaFracToTime,timeToFrac:russiaTimeToFrac,syncPlaying:v=>{russiaPlaying=v;}});
  }
  russiaStop(); $('russiaScrub').value=0; russiaSetTime(0);
  const russiaView=()=>{ russiaMap.invalidateSize();
    const bar=$('russiaTimeline').getBoundingClientRect().height||0;
    russiaMap.fitBounds([[42.5,27.5],[61.5,62]],{animate:false,paddingTopLeft:[10,10],paddingBottomRight:[10,bar+16]}); };
  russiaView(); setTimeout(russiaView,80); setTimeout(russiaView,450);
  setTimeout(()=>{ if(russiaMapOpen && !russiaPlaying) russiaTogglePlay(); },500);
  wakeUI();
}
function closeRussiaMap(){
  if(!russiaMapOpen) return;
  russiaStop(); russiaMapOpen=false; $('russiaMapWrap').hidden=true; syncDetailMapHint();
  altitude=1.85; globe.pointOfView({lat:60,lng:90,altitude:1.85},0); wakeUI();
}
function maybeRussiaMap(){
  if(focusId==='russia' && !customFocus && altitude<0.62) openRussiaMap();
  else if(russiaMapOpen && focusId!=='russia') closeRussiaMap();
}


/* Death of Yugoslavia HISTORY map (Bo, 2 Jan 2027, TEST page first):
   whole former Yugoslavia AND each republic on its own, same language as
   the approved Ukraine map: gold border = whole former Yugoslavia,
   dated snapshots (slider picks exactly one, no morph), who controls
   what, control/occupied zones approx., legend + source always visible,
   independent and attributed. Republic borders: Natural Earth 50m
   (public domain) in yugoslavia-data.js. Control zones are own
   schematic approx. polygons drawn from published reference maps,
   labelled approx. on the map. Kosovo/Vojvodina were autonomous
   provinces inside Serbia in the SFRJ; Kosovo status after 2008 is
   disputed and is written that way, with both claims attributed. */
const YU_SRC_FILM='https://en.wikipedia.org/wiki/The_Death_of_Yugoslavia';
const YU_SRC_BRIT='https://www.britannica.com/event/Bosnian-War/War-crimes-and-trials';
const YU_SRC_UN='https://news.un.org/en/story/2001/08/5202';
const YU_SRC_UNK='https://media.un.org/unifeed/en/asset/d158/d1589919';
const YU_REPUBLICS=[
 {id:'slovenia',name:'Slovenia',flag:'🇸🇮',capital:'Ljubljana',lat:46.05,lng:14.51,bounds:[[45.4,13.3],[46.9,16.6]]},
 {id:'croatia',name:'Croatia',flag:'🇭🇷',capital:'Zagreb',lat:45.81,lng:15.98,bounds:[[42.3,13.4],[46.6,19.5]]},
 {id:'bosnia',name:'Bosnia and Herzegovina',flag:'🇧🇦',capital:'Sarajevo',lat:43.86,lng:18.41,bounds:[[42.5,15.7],[45.3,19.7]]},
 {id:'serbia',name:'Serbia',flag:'🇷🇸',capital:'Belgrade',lat:44.82,lng:20.46,bounds:[[42.2,18.8],[46.2,23.1]]},
 {id:'montenegro',name:'Montenegro',flag:'🇲🇪',capital:'Podgorica',lat:42.44,lng:19.26,bounds:[[41.8,18.4],[43.6,20.4]]},
 {id:'macedonia',name:'North Macedonia',flag:'🇲🇰',capital:'Skopje',lat:41.99,lng:21.43,bounds:[[40.8,20.4],[42.4,23.1]]},
 {id:'kosovo',name:'Kosovo',flag:'🇽🇰',capital:'Pristina',lat:42.66,lng:21.17,bounds:[[41.8,20.0],[43.3,21.8]]}
];
/* Control zones, schematic approx. [lat,lng] polygons, own drawing */
const YU_ZONES={
 rsk:[[[45.9,16.1],[45.7,17.2],[45.3,17.9],[45.2,18.6],[45.6,19.0],[45.9,18.4],[45.8,17.5],[46.0,16.7]],
      [[45.3,15.9],[45.1,16.3],[44.9,16.2],[44.7,15.8],[44.8,15.2],[45.1,15.1],[45.3,15.5]],
      [[44.6,15.9],[44.4,16.4],[44.1,16.3],[43.9,15.9],[44.1,15.4],[44.4,15.4]]],
 eastSlavonia:[[[45.9,18.4],[45.7,19.0],[45.4,19.1],[45.3,18.6],[45.5,18.3]]],
 rsBosnia:[[[45.2,15.8],[45.1,17.0],[45.0,18.0],[45.0,19.0],[44.8,19.6],[44.2,19.6],[43.8,19.5],[43.4,18.9],[43.2,18.3],[43.5,17.9],[43.9,17.6],[44.3,17.2],[44.7,16.6],[45.0,16.0]]],
 herzegBosnia:[[[43.9,17.0],[43.7,17.8],[43.2,18.1],[42.7,18.2],[42.6,17.6],[43.0,17.0],[43.5,16.7]]],
 federationBosnia:[[[45.0,15.8],[44.8,16.6],[44.4,17.2],[44.0,17.7],[43.6,18.0],[43.2,18.4],[43.0,17.8],[43.4,17.1],[43.8,16.6],[44.2,15.9]]]
};
/* status per republic: sfrj | leaving | war | independent | fry | disputed */
const YU_SNAPSHOTS=[
 {date:'1990-01-01',label:'One country: socialist Yugoslavia, six republics',note:'Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro and Macedonia, plus autonomous provinces Kosovo and Vojvodina inside Serbia. Nationalist governments win the first free elections in 1990.',status:{slovenia:'sfrj',croatia:'sfrj',bosnia:'sfrj',serbia:'sfrj',montenegro:'sfrj',macedonia:'sfrj',kosovo:'sfrj'},zones:[]},
 {date:'1991-06-27',label:'Slovenia and Croatia declare independence; Ten-Day War',note:'Declared 25 June 1991. The Yugoslav army (JNA) moves into Slovenia; fighting lasts about ten days, then the JNA withdraws. War is starting in Croatia.',status:{slovenia:'war',croatia:'leaving',bosnia:'sfrj',serbia:'sfrj',montenegro:'sfrj',macedonia:'sfrj',kosovo:'sfrj'},zones:[]},
 {date:'1991-11-18',label:'Vukovar falls; Dubrovnik besieged',note:'After an 87-day siege Vukovar falls to the JNA and Serb forces; prisoners are later killed at Ovčara, as ICTY judgments found. Dubrovnik Old Town is shelled in December. Red hatch: land held by Croatian Serb forces (approx.).',status:{slovenia:'independent',croatia:'war',bosnia:'sfrj',serbia:'sfrj',montenegro:'sfrj',macedonia:'leaving',kosovo:'sfrj'},zones:['rsk']},
 {date:'1992-04-06',label:'War begins in Bosnia and Herzegovina',note:'Bosnia votes for independence in a referendum most Serbs boycott. Bosnian Serb forces, supported by the JNA and Serbia, seize large areas; Sarajevo siege begins. Red hatch: Bosnian Serb-held land and Krajina (approx.).',status:{slovenia:'independent',croatia:'war',bosnia:'war',serbia:'fry',montenegro:'fry',macedonia:'independent',kosovo:'fry'},zones:['rsk','rsBosnia']},
 {date:'1993-06-01',label:'Bosnia split three ways; Croat–Bosniak war too',note:'Bosnian Serb, Bosnian Croat (Herzeg-Bosnia) and Bosniak government forces hold separate zones and fight each other. UN declares Srebrenica a safe area. Zones approx.',status:{slovenia:'independent',croatia:'war',bosnia:'war',serbia:'fry',montenegro:'fry',macedonia:'independent',kosovo:'fry'},zones:['rsk','rsBosnia','herzegBosnia']},
 {date:'1995-07-11',label:'Srebrenica falls — genocide',note:'Bosnian Serb forces overrun the UN safe area and kill more than 8,000 Bosniak men and boys. The ICTY and the International Court of Justice ruled this was genocide.',status:{slovenia:'independent',croatia:'war',bosnia:'war',serbia:'fry',montenegro:'fry',macedonia:'independent',kosovo:'fry'},zones:['rsk','rsBosnia','herzegBosnia']},
 {date:'1995-08-07',label:'Operation Storm retakes the Krajina',note:'Croatia retakes most Serb-held land in days; an estimated 150,000–200,000 Serbs flee. Crimes against Serb civilians were also committed, as ICTY cases documented. Only Eastern Slavonia remains outside Zagreb control.',status:{slovenia:'independent',croatia:'independent',bosnia:'war',serbia:'fry',montenegro:'fry',macedonia:'independent',kosovo:'fry'},zones:['eastSlavonia','rsBosnia','herzegBosnia']},
 {date:'1995-12-14',label:'Dayton Agreement ends the Bosnian war',note:'Signed in Paris. Bosnia stays one state of two entities: Federation (about 51%) and Republika Srpska (about 49%). About 100,000 died in Bosnia; about two million fled. Eastern Slavonia returns peacefully by 1998.',status:{slovenia:'independent',croatia:'independent',bosnia:'independent',serbia:'fry',montenegro:'fry',macedonia:'independent',kosovo:'fry'},zones:['rsBosnia','federationBosnia']},
 {date:'1999-03-24',label:'Kosovo war; NATO bombs Yugoslavia',note:'After killings and expulsions of Kosovo Albanians by Serb forces and KLA attacks, NATO bombs the Federal Republic of Yugoslavia (Serbia and Montenegro) for 78 days. Hundreds of thousands of Kosovo Albanians flee or are expelled.',status:{slovenia:'independent',croatia:'independent',bosnia:'independent',serbia:'war',montenegro:'war',macedonia:'independent',kosovo:'war'},zones:['rsBosnia','federationBosnia']},
 {date:'1999-06-10',label:'Serb forces leave Kosovo; UN administration',note:'War ends. Kosovo is placed under UN administration while legally, under UN Resolution 1244, remaining part of Yugoslavia/Serbia. Many Serbs and other non-Albanians flee Kosovo in the aftermath.',status:{slovenia:'independent',croatia:'independent',bosnia:'independent',serbia:'fry',montenegro:'fry',macedonia:'independent',kosovo:'disputed'},zones:['rsBosnia','federationBosnia']},
 {date:'2001-08-13',label:'Ohrid Agreement ends Macedonia conflict',note:'Fighting between Macedonian forces and ethnic Albanian insurgents ends with the Ohrid Framework Agreement on rights and power-sharing.',status:{slovenia:'independent',croatia:'independent',bosnia:'independent',serbia:'fry',montenegro:'fry',macedonia:'independent',kosovo:'disputed'},zones:['rsBosnia','federationBosnia']},
 {date:'2006-06-03',label:'Montenegro independent; Serbia alone',note:'Montenegro votes for independence in a referendum and declares it on 3 June 2006. Serbia continues as a separate state. The last piece of Yugoslavia is gone.',status:{slovenia:'independent',croatia:'independent',bosnia:'independent',serbia:'independent',montenegro:'independent',macedonia:'independent',kosovo:'disputed'},zones:['rsBosnia','federationBosnia']},
 {date:'2008-02-17',label:'Kosovo declares independence — disputed',note:'Kosovo declares independence. Serbia does not recognise it and claims Kosovo as its territory; many states recognise Kosovo, others do not; Kosovo is not a UN member. Yellow dashed = disputed status, not legal status.',status:{slovenia:'independent',croatia:'independent',bosnia:'independent',serbia:'independent',montenegro:'independent',macedonia:'independent',kosovo:'disputed'},zones:['rsBosnia','federationBosnia']}
];
const YU_EVENTS=[
 {rep:'slovenia',date:'1990-12-23',lat:46.05,lng:14.51,icon:'🗳️',city:'Ljubljana',label:'Referendum: most Slovenes vote for independence',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'slovenia',date:'1991-06-27',lat:46.05,lng:14.51,icon:'🛡️',city:'Ljubljana',label:'Ten-Day War begins; JNA moves on border posts and airport',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'slovenia',date:'1991-07-07',lat:45.96,lng:13.65,icon:'🕊️',city:'Brioni',label:'Brioni Agreement ends the war; JNA leaves Slovenia by October',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'croatia',date:'1991-06-25',lat:45.81,lng:15.98,icon:'📜',city:'Zagreb',label:'Croatia declares independence',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'croatia',date:'1991-11-18',lat:45.34,lng:19.00,icon:'💥',city:'Vukovar',label:'Vukovar falls after 87-day siege; Ovčara killings follow',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'croatia',date:'1991-12-06',lat:42.65,lng:18.09,icon:'💥',city:'Dubrovnik',label:'Heaviest shelling of Dubrovnik Old Town',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'croatia',date:'1995-08-04',lat:44.04,lng:16.19,icon:'🛡️',city:'Knin',label:'Operation Storm begins; Krajina retaken, Serb exodus',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'bosnia',date:'1992-04-06',lat:43.86,lng:18.41,icon:'🛡️',city:'Sarajevo',label:'Siege of Sarajevo begins, lasting almost four years',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'bosnia',date:'1993-11-09',lat:43.34,lng:17.81,icon:'💥',city:'Mostar',label:'Stari Most bridge destroyed in Croat–Bosniak fighting',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'bosnia',date:'1995-07-11',lat:44.10,lng:19.30,icon:'💥',city:'Srebrenica',label:'Safe area falls; more than 8,000 Bosniak men and boys killed — genocide, ICTY/ICJ ruled',src:YU_SRC_UN,srcName:'UN/ICTY'},
 {rep:'bosnia',date:'1995-12-14',lat:43.86,lng:18.41,icon:'🕊️',city:'Sarajevo',label:'Dayton Agreement signed in Paris; war ends',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'serbia',date:'1989-06-28',lat:42.70,lng:21.17,icon:'📜',city:'Gazimestan',label:'Milošević speech at Kosovo 600th anniversary; autonomy already cut',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'serbia',date:'1992-04-27',lat:44.82,lng:20.46,icon:'📜',city:'Belgrade',label:'Federal Republic of Yugoslavia proclaimed: Serbia + Montenegro',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'serbia',date:'1999-03-24',lat:44.82,lng:20.46,icon:'✈',city:'Belgrade',label:'NATO bombing of Yugoslavia begins',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'serbia',date:'2000-10-05',lat:44.82,lng:20.46,icon:'🗳️',city:'Belgrade',label:'Milošević falls after disputed election protests',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'montenegro',date:'1991-10-01',lat:42.65,lng:18.09,icon:'🛡️',city:'Dubrovnik front',label:'JNA and Montenegrin reservists besiege Dubrovnik area',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'montenegro',date:'2006-05-21',lat:42.44,lng:19.26,icon:'🗳️',city:'Podgorica',label:'Referendum votes for independence',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'montenegro',date:'2006-06-03',lat:42.44,lng:19.26,icon:'📜',city:'Podgorica',label:'Montenegro declares independence',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'macedonia',date:'1991-09-08',lat:41.99,lng:21.43,icon:'🗳️',city:'Skopje',label:'Referendum for independence; leaves Yugoslavia without war',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'macedonia',date:'1999-04-01',lat:42.13,lng:21.72,icon:'🛡️',city:'Blace border',label:'Hundreds of thousands of Kosovo refugees enter Macedonia',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'macedonia',date:'2001-08-13',lat:41.12,lng:20.80,icon:'🕊️',city:'Ohrid',label:'Ohrid Framework Agreement ends 2001 conflict',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'kosovo',date:'1989-03-23',lat:42.66,lng:21.17,icon:'📜',city:'Pristina',label:'Kosovo autonomy largely revoked by Serbia',src:YU_SRC_FILM,srcName:'BBC series'},
 {rep:'kosovo',date:'1999-03-24',lat:42.66,lng:21.17,icon:'💥',city:'Pristina',label:'Kosovo war and expulsions; NATO bombing begins',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'kosovo',date:'1999-06-10',lat:42.66,lng:21.17,icon:'🕊️',city:'Pristina',label:'UN administration begins under Resolution 1244',src:YU_SRC_BRIT,srcName:'Britannica'},
 {rep:'kosovo',date:'2008-02-17',lat:42.66,lng:21.17,icon:'📜',city:'Pristina',label:'Kosovo declares independence; Serbia does not recognise it',src:YU_SRC_BRIT,srcName:'Britannica'}
];
const YU_WATCH=[
 {lat:46.05,lng:14.51,city:'Ljubljana',text:'Ten-Day War, 1991'},
 {lat:45.34,lng:19.00,city:'Vukovar',text:'Siege and fall, 1991'},
 {lat:42.65,lng:18.09,city:'Dubrovnik',text:'Siege and shelling, 1991'},
 {lat:43.86,lng:18.41,city:'Sarajevo',text:'Siege, 1992–1996'},
 {lat:43.34,lng:17.81,city:'Mostar',text:'Stari Most destroyed, 1993'},
 {lat:44.10,lng:19.30,city:'Srebrenica',text:'Genocide, July 1995'},
 {lat:44.04,lng:16.19,city:'Knin',text:'Operation Storm, 1995'},
 {lat:44.82,lng:20.46,city:'Belgrade',text:'NATO bombing, 1999'},
 {lat:42.66,lng:21.17,city:'Pristina',text:'Kosovo war, 1999'}
];
let yugoslaviaMap=null,yugoslaviaMapOpen=false,yugoslaviaTimer=null,yugoslaviaPlaying=false;
let yugoslaviaIndex=0,yugoslaviaView='whole',yugoslaviaWatchOn=false;
let yugoslaviaLayers=[],yugoslaviaMarkers=[],yugoslaviaWatchMarkers=[];
const YU_STATUS_STYLE={
 sfrj:{color:'#7dd3fc',weight:2,opacity:1,fillColor:'#1e5aa0',fillOpacity:.72},
 leaving:{color:'#6ee7b7',weight:2,opacity:1,fillColor:'#108c6e',fillOpacity:.62},
 independent:{color:'#6ee7b7',weight:2,opacity:1,fillColor:'#108c6e',fillOpacity:.72},
 fry:{color:'#c4b5fd',weight:2,opacity:1,fillColor:'#5b4a9e',fillOpacity:.72},
 war:{color:'#fdba74',weight:2.5,opacity:1,fillColor:'#e67814',fillOpacity:.72},
 disputed:{color:'#fde047',weight:3,opacity:1,dashArray:'9 7',fillColor:'#facc15',fillOpacity:.45}
};
function yugoslaviaStop(){ yugoslaviaPlaying=false; clearInterval(yugoslaviaTimer); const b=$('yugoslaviaPlay'); if(b)b.textContent='▶'; }
function yugoslaviaSetSnapshot(i){
  yugoslaviaIndex=Math.max(0,Math.min(YU_SNAPSHOTS.length-1,i));
  const snap=YU_SNAPSHOTS[yugoslaviaIndex];
  $('yugoslaviaDate').textContent=snap.date;
  $('yugoslaviaScrub').value=yugoslaviaIndex;
  const viewName=yugoslaviaView==='whole'?'Whole former Yugoslavia':(YU_REPUBLICS.find(r=>r.id===yugoslaviaView)||{}).name;
  $('yugoslaviaSnapshotLabel').innerHTML='<b>'+snap.date+'</b> · '+viewName+' — '+snap.label+'<span class="yuNote">'+snap.note+'</span>';
  $('yugoslaviaSource').innerHTML='Source: <a href="'+YU_SRC_FILM+'" target="_blank" rel="noopener noreferrer">BBC “The Death of Yugoslavia” series ↗</a>, <a href="'+YU_SRC_BRIT+'" target="_blank" rel="noopener noreferrer">Britannica ↗</a>, <a href="'+YU_SRC_UN+'" target="_blank" rel="noopener noreferrer">UN/ICTY ↗</a>. Borders: Natural Earth 50m (public domain). Control zones are schematic, approx. Colours show who controlled the ground in the sources, not legal status; disputed claims are attributed in the text.';
  const evs=YU_EVENTS.filter(e=>e.date<=snap.date && (yugoslaviaView==='whole'||e.rep===yugoslaviaView)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5); /* newest first, by event date */
  $('yugoslaviaEvents').innerHTML=evs.length?evs.map(e=>'<div><b>'+e.date+'</b> '+e.icon+' <b>'+e.city+'</b> — '+e.label+' · <a href="'+e.src+'" target="_blank" rel="noopener noreferrer">'+e.srcName+' ↗</a></div>').join('')
    :'<div>Press play — the story starts in 1990.</div>';
  if(!yugoslaviaMap) return;
  yugoslaviaLayers.forEach(l=>yugoslaviaMap.removeLayer(l)); yugoslaviaLayers=[];
  yugoslaviaMarkers.forEach(m=>yugoslaviaMap.removeLayer(m)); yugoslaviaMarkers=[];
  const geo=window.YUGOSLAVIA_GEO||{};
  /* gold whole first, then republic fills, then zones, then gold outline on top */
  YU_REPUBLICS.forEach(r=>{ if(geo[r.id]) yugoslaviaLayers.push(L.geoJSON({type:'Feature',geometry:geo[r.id],properties:{}},{interactive:false,style:{color:'#ffd700',weight:5,opacity:1,fill:false}}).addTo(yugoslaviaMap)); });
  YU_REPUBLICS.forEach(r=>{
    if(!geo[r.id]) return;
    const dim=yugoslaviaView!=='whole'&&yugoslaviaView!==r.id;
    const st={...YU_STATUS_STYLE[snap.status[r.id]||'sfrj']};
    if(dim) st.fillOpacity=.18;
    yugoslaviaLayers.push(L.geoJSON({type:'Feature',geometry:geo[r.id],properties:{}},{interactive:false,style:st}).addTo(yugoslaviaMap));
  });
  snap.zones.forEach(z=>{ (YU_ZONES[z]||[]).forEach(poly=>{
    yugoslaviaLayers.push(L.polygon(poly,{interactive:false,color:'#ff5a5a',weight:2.5,opacity:1,fillColor:'#dc2626',fillOpacity:.55,dashArray:'7 5'}).addTo(yugoslaviaMap));
  }); });
  YU_REPUBLICS.forEach(r=>{ if(geo[r.id]) yugoslaviaLayers.push(L.geoJSON({type:'Feature',geometry:geo[r.id],properties:{}},{interactive:false,style:{color:'#ffd700',weight:2,opacity:.95,fill:false}}).addTo(yugoslaviaMap)); });
  YU_REPUBLICS.forEach(r=>{
    yugoslaviaMarkers.push(L.marker([r.lat,r.lng],{interactive:false,zIndexOffset:900,icon:L.divIcon({className:'yuCityLabel',iconSize:[190,24],iconAnchor:[95,12],html:'<span>'+r.flag+' '+r.name+'</span>'})}).addTo(yugoslaviaMap));
  });
  YU_EVENTS.filter(e=>e.date<=snap.date&&(yugoslaviaView==='whole'||e.rep===yugoslaviaView)).forEach(e=>{
    yugoslaviaMarkers.push(L.marker([e.lat,e.lng],{interactive:false,zIndexOffset:1000,icon:L.divIcon({className:'yuCityLabel',iconSize:[190,24],iconAnchor:[95,30],html:'<span>'+e.icon+' '+e.city+' '+e.date.slice(0,4)+'</span>'})}).addTo(yugoslaviaMap));
  });
  yugoslaviaWatchMarkers.forEach(m=>yugoslaviaMap.removeLayer(m)); yugoslaviaWatchMarkers=[];
  if(yugoslaviaWatchOn){
    YU_WATCH.forEach(w=>{
      const m=L.marker([w.lat,w.lng],{zIndexOffset:1100,icon:L.divIcon({className:'yuWatchIcon',iconSize:[170,64],iconAnchor:[85,58],html:'<span>📺</span><small>'+w.city+'</small>'})}).addTo(yugoslaviaMap);
      m.bindPopup('<b>📺 '+w.city+'</b><br>'+w.text+'<br>Watch the story in the BBC documentary series <a href="'+YU_SRC_FILM+'" target="_blank" rel="noopener noreferrer">“The Death of Yugoslavia” (Smrt Jugoslavije) ↗</a>. Link only, no copied video.');
      yugoslaviaWatchMarkers.push(m);
    });
  }
}
function yugoslaviaSetView(view){
  yugoslaviaView=view;
  document.querySelectorAll('#yugoslaviaViews button').forEach(b=>b.classList.toggle('active',b.dataset.yuView===view));
  if(yugoslaviaMap){
    /* View first, layers second: polygons/markers added before Leaflet
       has a view never render (same root cause as Iran, 2 Jan 2027). */
    yugoslaviaMap.invalidateSize();
    const bar=$('yugoslaviaTimeline').getBoundingClientRect().height||0;
    const bounds=view==='whole'?[[40.7,13.2],[46.9,23.2]]:(YU_REPUBLICS.find(r=>r.id===view)||{}).bounds;
    if(bounds) yugoslaviaMap.fitBounds(bounds,{animate:false,paddingTopLeft:[10,10],paddingBottomRight:[10,bar+16]});
  }
  yugoslaviaSetSnapshot(yugoslaviaIndex);
}
function yugoslaviaTogglePlay(){
  if(yugoslaviaPlaying){ yugoslaviaStop(); return; }
  yugoslaviaPlaying=true; $('yugoslaviaPlay').textContent='⏸';
  if(yugoslaviaIndex>=YU_SNAPSHOTS.length-1) yugoslaviaSetSnapshot(0);
  clearInterval(yugoslaviaTimer);
  yugoslaviaTimer=setInterval(()=>{
    if(yugoslaviaIndex>=YU_SNAPSHOTS.length-1){ yugoslaviaStop(); return; }
    yugoslaviaSetSnapshot(yugoslaviaIndex+1);
    if(yugoslaviaIndex>=YU_SNAPSHOTS.length-1) yugoslaviaStop();
  },2200);
}
async function openYugoslaviaMap(view,snapIndex){
  if(view) yugoslaviaView=view;
  if(snapIndex!==undefined) yugoslaviaIndex=snapIndex;
  if(yugoslaviaMapOpen){ yugoslaviaSetView(yugoslaviaView); return; }
  yugoslaviaMapOpen=true;
  try{
    await loadCubaMapLib();
    if(!window.YUGOSLAVIA_GEO) await loadScriptOnce('yugoslavia-data.js?v=20270102-yugoslavia-fix-v27');
  }catch(err){ yugoslaviaMapOpen=false; return; }
  $('yugoslaviaMapWrap').hidden=false; syncDetailMapHint();
  if(!yugoslaviaMap){
    yugoslaviaMap=L.map('yugoslaviaMap',{zoomControl:true,zoomSnap:.25,minZoom:5,maxZoom:15,center:[43.9,18.4],zoom:6}); /* center+zoom up front, see Iran note */
    const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(yugoslaviaMap);
    let tileErr=0; tiles.on('tileerror',()=>{ if(++tileErr===3){ yugoslaviaMap.removeLayer(tiles);
      L.tileLayer('https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors &copy; CARTO'}).addTo(yugoslaviaMap); } });
    ['Italy','Austria','Hungary','Romania','Bulgaria','Greece','Albania'].forEach(name=>{
      const f=countries.find(x=>countryName(x)===name); if(!f) return;
      L.geoJSON(f,{interactive:false,style:{color:'#7df9ff',weight:2,opacity:.8,fillColor:'#00f0ff',fillOpacity:0.04}}).addTo(yugoslaviaMap);
    });
    $('yugoslaviaViews').innerHTML='<button type="button" data-yu-view="whole">🌍 Whole Yugoslavia</button>'
      +YU_REPUBLICS.map(r=>'<button type="button" data-yu-view="'+r.id+'">'+r.flag+' '+r.name+'</button>').join('');
    $('yugoslaviaViews').querySelectorAll('button').forEach(b=>b.onclick=()=>{ yugoslaviaStop(); yugoslaviaSetView(b.dataset.yuView); });
    $('yugoslaviaTicks').innerHTML=YU_SNAPSHOTS.map((s,i)=>'<i style="left:'+(i/(YU_SNAPSHOTS.length-1)*100).toFixed(2)+'%" title="'+s.date+'"></i>').join('');
    $('yugoslaviaScrub').max=YU_SNAPSHOTS.length-1;
    $('yugoslaviaScrub').addEventListener('input',ev=>{ yugoslaviaStop(); yugoslaviaSetSnapshot(+ev.target.value); });
    $('yugoslaviaPlay').onclick=()=>yugoslaviaTogglePlay();
    $('yugoslaviaPrev').onclick=()=>{ yugoslaviaStop(); yugoslaviaSetSnapshot((yugoslaviaIndex+YU_SNAPSHOTS.length-1)%YU_SNAPSHOTS.length); };
    $('yugoslaviaNext').onclick=()=>{ yugoslaviaStop(); yugoslaviaSetSnapshot((yugoslaviaIndex+1)%YU_SNAPSHOTS.length); };
    $('yugoslaviaWatch').onclick=()=>{ yugoslaviaWatchOn=!yugoslaviaWatchOn;
      $('yugoslaviaWatch').classList.toggle('active',yugoslaviaWatchOn);
      $('yugoslaviaWatch').setAttribute('aria-pressed',String(yugoslaviaWatchOn));
      yugoslaviaSetSnapshot(yugoslaviaIndex); };
    $('yugoslaviaMapClose').onclick=()=>closeYugoslaviaMap();
    yugoslaviaMap.on('zoomend',()=>{ if(yugoslaviaMap.getZoom()<=4) closeYugoslaviaMap(); });
  }
  yugoslaviaStop();
  const view2=()=>{ yugoslaviaMap.invalidateSize(); yugoslaviaSetView(yugoslaviaView); };
  view2(); setTimeout(view2,80); setTimeout(view2,450);
  wakeUI();
}
function closeYugoslaviaMap(){
  if(!yugoslaviaMapOpen) return;
  yugoslaviaStop(); yugoslaviaMapOpen=false; $('yugoslaviaMapWrap').hidden=true; syncDetailMapHint();
  altitude=1.25; globe.pointOfView({lat:44.2,lng:18.5,altitude:1.25},0); wakeUI();
}
const YUGOSLAVIA_EVENTS=YU_SNAPSHOTS.map(s=>({date:s.date,lat:44.2,lng:18.5,icon:'🏛️',city:'Yugoslavia',label:s.label,src:YU_SRC_FILM,srcName:'BBC series'}));

/* History branch (Bo, 29 Dec 2026): By country (countries only, then
   latest timeline + events newest->oldest) or Choose an era (era ->
   conflicts in that era). No listing everything at once. */
const CUBA_EVENTS=[
 {date:'2026-12-28',lat:23.11,lng:-82.37,icon:'💥',city:'Port of Havana',label:'US attack on military facility and naval shipyard',src:'https://www.reuters.com/world/americas/us-strikes-cuba-what-we-know-so-far-2026-12-28/',srcName:'Reuters'}
];
const HISTORY_COUNTRIES=[
 {id:'iraq',name:'Iraq',flag:'🇮🇶',events:IRAQ_EVENTS},
 {id:'iran',name:'Iran',flag:'🇮🇷',events:IRAN_EVENTS},
 {id:'israel',name:'Israel',flag:'🇮🇱',events:ISRAEL_EVENTS},
 {id:'cuba',name:'Cuba',flag:'🇨🇺',events:CUBA_EVENTS},
 {id:'sudan',name:'Sudan',flag:'🇸🇩',events:SUDAN_EVENTS},
 {id:'ukraine',name:'Ukraine',flag:'🇺🇦',events:UKRAINE_EVENTS},
 {id:'russia',name:'Russia',flag:'🇷🇺',events:RUSSIA_EVENTS},
 {id:'yugoslavia',name:'Death of Yugoslavia',flag:'🏛️',events:YUGOSLAVIA_EVENTS}
];
let historyMode='country', historyCountry=null, historyEra=null;
const HISTORY_ERAS=[
 {id:'1990s',name:'1990s',from:'1990-01-01',to:'1999-12-31'},
 {id:'2000s',name:'2000s',from:'2000-01-01',to:'2009-12-31'},
 {id:'2010s',name:'2010s',from:'2010-01-01',to:'2019-12-31'},
 {id:'2020s',name:'2020s',from:'2020-01-01',to:'2029-12-31'}
];
const HISTORY_CONFLICTS=[
 {country:'iraq',name:'Iraq War',from:'2003-01-01',to:'2011-12-31'},
 {country:'iraq',name:'War against ISIS in Iraq',from:'2014-01-01',to:'2017-12-31'},
 {country:'israel',name:'Israel — Gaza & Lebanon war',from:'2023-01-01',to:'2027-12-31'},
 {country:'iran',name:'Iran — Israel & USA conflict',from:'2024-01-01',to:'2027-12-31'},
 {country:'cuba',name:'US attack on Cuba',from:'2026-01-01',to:'2026-12-31'},
 {country:'sudan',name:'Sudan civil war',from:'2023-01-01',to:'2026-12-31'},
 {country:'ukraine',name:'Russia — Ukraine war',from:'2014-01-01',to:'2026-12-31'},
 {country:'russia',name:'Ukraine attacks inside Russia',from:'2022-01-01',to:'2026-12-31'},
 {country:'yugoslavia',name:'Death of Yugoslavia — whole and republics',from:'1990-01-01',to:'2008-12-31'}
];
function sortedEvents(c){ return [...c.events].sort((a,b)=>b.date.localeCompare(a.date)); }
function historyEventButton(c,ev,showCountry){
  return `<button class="historyEvent" type="button" data-history-country="${c.id}" data-history-date="${ev.date}" data-history-city="${ev.city}"><span class="hDate">${ev.date}</span>${showCountry?`<span class="hCountry">${c.name}</span>`:''}<span>${ev.icon} ${ev.city} — ${ev.label}</span></button>`;
}
function renderHistory(){
  $('historyByCountry').classList.toggle('active',historyMode==='country');
  $('historyByEra').classList.toggle('active',historyMode==='era');
  if(historyMode==='country'){
    /* Countries only first — no event metež. Selected country expands
       below with events newest -> oldest. */
    /* Descending by when it happened (latest event), not insertion order (Bo). */
    const historyCountries=[...HISTORY_COUNTRIES].sort((a,b)=>sortedEvents(b)[0].date.localeCompare(sortedEvents(a)[0].date));
    $('historyList').innerHTML=historyCountries.map(c=>{
      const evs=sortedEvents(c), open=historyCountry===c.id;
      return `<div class="historyCountry"><button type="button" data-history-open="${c.id}" aria-expanded="${open}">${c.flag} ${c.name}<small>${evs.length} events · latest ${evs[0].date}</small></button>`+
        (open?evs.map(ev=>historyEventButton(c,ev,false)).join(''):'')+'</div>';
    }).join('');
  }else if(!historyEra){
    $('historyList').innerHTML='<div class="historyPrompt">Choose an era</div>'+HISTORY_ERAS.map(era=>{
      const n=HISTORY_CONFLICTS.filter(x=>x.from<=era.to && x.to>=era.from).length;
      return `<button class="historyEra" type="button" data-history-era="${era.id}">${era.name}<small>${n} conflicts</small></button>`;
    }).join('');
  }else{
    const era=HISTORY_ERAS.find(x=>x.id===historyEra);
    const conflicts=HISTORY_CONFLICTS.filter(x=>x.from<=era.to && x.to>=era.from).sort((a,b)=>b.to.localeCompare(a.to)||b.from.localeCompare(a.from)); /* newest first */
    $('historyList').innerHTML=`<button class="historyBack" type="button" data-history-eras>← Choose an era</button><div class="historyPrompt">${era.name} conflicts</div>`+
      conflicts.map((x,i)=>{const c=HISTORY_COUNTRIES.find(y=>y.id===x.country);
        return `<button class="historyEra" type="button" data-history-conflict="${i}">${c.flag} ${x.name}<small>${x.from.slice(0,4)}–${x.to.slice(0,4)}</small></button>`;}).join('');
    $('historyList').querySelector('[data-history-eras]').onclick=()=>{historyEra=null;renderHistory();wakeUI();};
    $('historyList').querySelectorAll('[data-history-conflict]').forEach(b=>b.onclick=()=>{
      const x=conflicts[+b.dataset.historyConflict], c=HISTORY_COUNTRIES.find(y=>y.id===x.country);
      const ev=[...c.events].filter(e=>e.date>=x.from&&e.date<=x.to).sort((a,b)=>a.date.localeCompare(b.date))[0];
      if(ev) openHistoryEvent(c.id,ev);
    });
  }
  $('historyList').querySelectorAll('[data-history-open]').forEach(b=>
    b.onclick=()=>openHistoryCountry(b.dataset.historyOpen));
  $('historyList').querySelectorAll('[data-history-era]').forEach(b=>
    b.onclick=()=>{historyEra=b.dataset.historyEra;renderHistory();wakeUI();});
  $('historyList').querySelectorAll('[data-history-country]').forEach(b=>
    b.onclick=()=>{
      const c=HISTORY_COUNTRIES.find(x=>x.id===b.dataset.historyCountry);
      const ev=c && c.events.find(e=>e.date===b.dataset.historyDate && e.city===b.dataset.historyCity);
      if(c && ev) openHistoryEvent(c.id,ev);
    });
}
async function openHistoryCountry(id){
  const c=HISTORY_COUNTRIES.find(x=>x.id===id);
  if(!c) return;
  historyCountry=id; renderHistory(); /* expanded list waits below, newest first */
  openHistoryEvent(id,sortedEvents(c)[0]); /* opens latest conflict timeline */
}
async function openHistoryEvent(id,ev){
  if(id==='yugoslavia'){ setBranch('history',false); $('question').textContent='History — Death of Yugoslavia'; const idx=YU_SNAPSHOTS.findIndex(x=>x.date===ev.date); await openYugoslaviaMap('whole',idx>=0?idx:0); wakeUI(); return; }
  setBranch('history',false); setFocus(id);
  $('question').textContent='History — who, where, when?';
  if(id==='iraq'){
    await openIraqMap();
    iraqStop(); iraqSetTime((Date.parse(ev.date)-iraqT0)/(iraqT1-iraqT0));
    if(iraqMap) iraqMap.setView([ev.lat,ev.lng],Math.max(iraqMap.getZoom(),8));
  }else if(id==='iran'){
    await openIranMap();
    iranStop(); iranSetTime((Date.parse(ev.date)-iranT0)/(iranT1-iranT0));
    if(iranMap) iranMap.setView([ev.lat,ev.lng],Math.max(iranMap.getZoom(),8));
  }else if(id==='israel'){
    await openIsraelMap();
    israelStop(); israelSetTime((Date.parse(ev.date)-israelT0)/(israelT1-israelT0));
    if(israelMap) israelMap.setView([ev.lat,ev.lng],Math.max(israelMap.getZoom(),9));
  }else if(id==='sudan'){
    await openSudanMap();
    sudanStop(); sudanSetTime((Date.parse(ev.date)-sudanT0)/(sudanT1-sudanT0));
    if(sudanMap) sudanMap.setView([ev.lat,ev.lng],Math.max(sudanMap.getZoom(),7));
  }else if(id==='ukraine'){
    await openUkraineMap();
    ukraineStop();
    const idx=UKRAINE_SNAPSHOTS.findIndex(s=>s.date===ev.date);
    ukraineSetSnapshot(idx>=0?idx:UKRAINE_SNAPSHOTS.length-1);
    if(ukraineMap) ukraineMap.fitBounds([[44.0,22.0],[52.4,40.3]],{animate:false,padding:[8,8]});
  }else if(id==='russia'){
    await openRussiaMap();
    russiaStop(); russiaSetTime(russiaTimeToFrac(Date.parse(ev.date)));
    if(russiaMap) russiaMap.setView([ev.lat,ev.lng],Math.max(russiaMap.getZoom(),6));
  }else if(id==='cuba'){
    await openCubaMap();
    if(cubaMap) cubaMap.setView([ev.lat,ev.lng],Math.max(cubaMap.getZoom(),9));
  }
  wakeUI();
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
  attackEls = []; attackClose = null;
  const attack = (!customFocus ? (GLOBE_ATTACK_MARKERS[focusId] || []) : [])
    .map(marker => ({ lat:marker.lat, lng:marker.lng, kind:'attack', marker }));
  globe.htmlElementsData([...small, ...badges, ...attack])
    .htmlLat(d => d.lat).htmlLng(d => d.lng)
    .htmlAltitude(0.045)
    .htmlElement(d => {
      const el = document.createElement('div');
      if(d.kind === 'small'){
        el.innerHTML = `<img class="smallFlag" src="https://flagcdn.com/w40/${d.code}.png" alt="">`;
      } else if(d.kind === 'attack'){
        /* Big event on the globe (Bo, 29 Dec 2026 / 2 Jan 2027): default
           view shows only explosion sign, no plane. Zoomed close, a static
           plane sits above the explosion. No flying loop, no ribbons. */
        attackEls.push({ el, marker:d.marker }); attackClose = null; updateAttackMarker();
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
  const sudanNote = focusId==='sudan' ? '<span class="legendItem">Two armies fight inside Sudan. Outside claims: Sudan accuses UAE and Chad of backing the RSF and calls Ethiopia an “aggressor state” (27 Dec 2026) — all three deny it. Egypt backs the army.</span>' : '';
  $('legend').innerHTML = sudanNote + vals.map(([id,pct]) => {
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
  if(id!=='cuba' && cubaMapOpen) closeCubaMap();
  if(id!=='iraq' && iraqMapOpen) closeIraqMap();
  if(id!=='iran' && iranMapOpen) closeIranMap();
  if(id!=='israel' && israelMapOpen) closeIsraelMap();
  if(id!=='sudan' && sudanMapOpen) closeSudanMap();
  if(id!=='ukraine' && ukraineMapOpen) closeUkraineMap();
  if(id!=='russia' && russiaMapOpen) closeRussiaMap();
  if(typeof yugoslaviaMapOpen!=='undefined' && yugoslaviaMapOpen) closeYugoslaviaMap();
  focusId = id; customFocus = null;
  const sc = SCENARIOS[id];
  $('question').textContent = `Status: ${sc.name}`;
  $('hint').textContent = 'Click any country and see who is pressuring it. Double-click a country for the detailed map if available.';
  document.querySelectorAll('[data-focus]').forEach(b =>
    b.classList.toggle('active', b.dataset.focus === id));
  altitude = sc.view.altitude;
  renderAll();
  if(move) globe.pointOfView(sc.view, 0); /* settle directly, no travel animation */
}

function setCustomFocus(name, center){
  customFocus = {
    name, country:name, capital:[center.lat, center.lng],
    view:{ lat:center.lat, lng:center.lng, altitude:1.35 },
    question:`Status: ${name}`, values:null
  };
  $('question').textContent = `Status: ${customFocus.name}`;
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
function closeHistory(){ $('historyMenu').hidden = true; }
function toggleMenu(){
  const m = $('menu'); const open = m.hidden;
  m.hidden = !open;
  $('menuBtn').setAttribute('aria-expanded', String(open));
  if(open) $('menuSearch').focus();
  wakeUI();
}
function setBranch(branch,render=true){
  currentView = branch==='history' ? 'history' : 'global';
  document.body.classList.toggle('branch-history',branch==='history');
  $('branchPressure').classList.toggle('active',branch==='pressure');
  $('branchHistory').classList.toggle('active',branch==='history');
  $('branchPressure').setAttribute('aria-pressed',String(branch==='pressure'));
  $('branchHistory').setAttribute('aria-pressed',String(branch==='history'));
  $('historyMenu').hidden = branch!=='history';
  if(branch==='history'){ closeMenu(); closeIraqMap(); $('question').textContent='History — pick a country or an era'; if(render) renderHistory(); }
  else { const sc=SCENARIOS[focusId]; if(sc && !customFocus) $('question').textContent=`Status: ${sc.name}`; }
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
  idleTimer = setTimeout(() => { if(!$('menu').hidden || !$('historyMenu').hidden) wakeUI(); else document.body.classList.add('ui-hidden'); }, 6000);
}

function loadScriptOnce(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.appendChild(s);});}
async function ensureLibs(){
  const bust='?v=20270102-timelines-v19&r='+Date.now();
  if(!window.Globe) await loadScriptOnce('vendor/globe.gl.min.js'+bust);
  if(!window.topojson) await loadScriptOnce('vendor/topojson-client.min.js'+bust);
  if(!window.Globe) throw new Error('Globe library missing');
}
async function init(){
  await ensureLibs();
  const testCanvas=document.createElement('canvas');
  const gl=testCanvas.getContext('webgl2')||testCanvas.getContext('webgl');
  if(!gl) throw new Error('WebGL is off in this browser — enable hardware acceleration in Firefox Settings, or open Georbit in Chrome/Edge.');
  const lose=gl.getExtension('WEBGL_lose_context'); if(lose) lose.loseContext();
  globe = Globe({rendererConfig:{antialias:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:false}})($('globe'))
    .backgroundColor('rgba(0,0,0,0)')
    .showAtmosphere(true).atmosphereColor('#00c8ff').atmosphereAltitude(0.16)
    .globeImageUrl(null); /* no CDN texture: Firefox/VPN blocked it, polygons carry the globe */
  try{ globe.renderer().setPixelRatio(1); }catch(_){}
  window.addEventListener('pagehide',()=>{ try{ globe.renderer().dispose(); globe.renderer().forceContextLoss(); }catch(_){} },{once:true});
  const controls = globe.controls();
  controls.autoRotate = true; controls.autoRotateSpeed = 0.32;
  $('globe').addEventListener('pointerdown', () => { controls.autoRotate = false; wakeUI(); }, { passive:true });
  globe.onZoom(pov => {
    altitude = pov.altitude;
    updateAttackMarker(); maybeCubaMap(); maybeIraqMap(); maybeIranMap(); maybeIsraelMap(); maybeSudanMap(); maybeUkraineMap(); maybeRussiaMap();
    /* Badges shrink gracefully on zoom but stay readable. */
    const s = Math.max(0.68, Math.min(1.15, 0.55 + altitude * 0.3));
    document.documentElement.style.setProperty('--badge-scale', s.toFixed(2));
    clearTimeout(zoomTimer);
    zoomTimer = setTimeout(() => { if(currentArcs.length) globe.arcStroke(arcStrokeWidth); }, 30);
  });
  globe.onPolygonClick(f => {
    const name = countryName(f);
    const now = Date.now();
    const isDouble = lastPolyClick.name === name && now - lastPolyClick.time < 500;
    lastPolyClick = { name, time: now };
    const hit = Object.entries(SCENARIOS).find(([,sc]) => sc.country === name);
    if(hit) setFocus(hit[0]);
    else {
      const c = centerOf(f);
      if(c && name) setCustomFocus(name, c); /* gold focus, no invented pressurers */
    }
    /* Bo, 29 Dec 2026: fast double-click a country auto-zooms/opens its
       detailed hologram map directly, no manual zoom hunting. Cuba/Iran (and Iraq in History)
       have detailed maps; any other country zooms in close on the globe. */
    if(isDouble){
      lastPolyClick = { name:null, time:0 };
      if(hit && hit[0]==='cuba') openCubaMap();
      else if(hit && hit[0]==='iraq' && currentView==='history') openIraqMap();
      else if(hit && hit[0]==='iran') openIranMap();
      else if(hit && hit[0]==='israel') openIsraelMap();
      else if(hit && hit[0]==='sudan') openSudanMap();
      else if(hit && hit[0]==='ukraine') openUkraineMap();
      else if(hit && hit[0]==='russia') openRussiaMap();
      else if(currentView==='history' && ['Slovenia','Croatia','Bosnia and Herz.','Serbia','Montenegro','Macedonia','Kosovo'].includes(name)) openYugoslaviaMap({'Slovenia':'slovenia','Croatia':'croatia','Bosnia and Herz.':'bosnia','Serbia':'serbia','Montenegro':'montenegro','Macedonia':'macedonia','Kosovo':'kosovo'}[name]);
      else {
        const c = centerOf(f);
        if(c){ altitude = 0.55; globe.pointOfView({lat:c.lat,lng:c.lng,altitude:0.55}, 600); }
      }
    }
    wakeUI();
  });
  /* Double-click anywhere on globe while Cuba/Iran in focus (Iraq only in History) also opens map. */
  $('globe').addEventListener('dblclick', e => {
    if(focusId==='cuba' && !customFocus){ e.preventDefault(); openCubaMap(); }
    else if(focusId==='iraq' && !customFocus && currentView==='history'){ e.preventDefault(); openIraqMap(); }
    else if(focusId==='iran' && !customFocus){ e.preventDefault(); openIranMap(); }
    else if(focusId==='israel' && !customFocus){ e.preventDefault(); openIsraelMap(); }
    else if(focusId==='sudan' && !customFocus){ e.preventDefault(); openSudanMap(); }
    else if(focusId==='ukraine' && !customFocus){ e.preventDefault(); openUkraineMap(); }
    else if(focusId==='russia' && !customFocus){ e.preventDefault(); openRussiaMap(); }
  });

  /* Local data first (Firefox/VPN may block jsDelivr), CDN only as fallback. */
  let topo = null, lastErr = null;
  for(const url of ['vendor/countries-110m.json?v=20270102-timelines-v19',
                    'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',
                    'https://unpkg.com/world-atlas@2/countries-110m.json']){
    try{ const res = await fetch(url,{cache:'no-store'}); if(!res.ok) throw new Error(url+' '+res.status); topo = await res.json(); break; }
    catch(err){ lastErr = err; }
  }
  if(!topo) throw lastErr || new Error('countries data unavailable');
  const feature = (window.topojson && window.topojson.feature)
    || (await import('https://cdn.jsdelivr.net/npm/topojson-client@3/+esm')).feature;
  countries = feature(topo, topo.objects.countries).features
    .filter(f => countryName(f) !== 'Antarctica');

  renderTabs();
  renderMenu();
  $('menuBtn').onclick = e => { e.stopPropagation(); toggleMenu(); };
  $('menuClose').onclick = () => { closeMenu(); wakeUI(); };
  $('branchPressure').onclick = () => setBranch('pressure');
  $('branchHistory').onclick = () => setBranch('history');
  $('historyClose').onclick = () => setBranch('pressure');
  $('historyByCountry').onclick = () => { historyMode='country'; renderHistory(); wakeUI(); };
  $('historyByEra').onclick = () => { historyMode='era'; historyEra=null; renderHistory(); wakeUI(); };
  $('menuSearch').addEventListener('input', e => { renderMenu(e.target.value); wakeUI(); });
  setFocus('iran'); /* latest news opens the page: Iran, 2 Jan 2027 */
  wakeUI();
  ['mousemove','touchstart','click'].forEach(ev =>
    window.addEventListener(ev, wakeUI, { passive:true }));
  $('cubaMapClose').onclick = () => closeCubaMap();
  $('iraqMapClose').onclick = () => closeIraqMap();
  $('iranMapClose').onclick = () => closeIranMap();
  $('israelMapClose').onclick = () => closeIsraelMap();
  $('sudanMapClose').onclick = () => closeSudanMap();
  $('ukraineMapClose').onclick = () => closeUkraineMap();
  $('russiaMapClose').onclick = () => closeRussiaMap();
  $('hideBtn').onclick = e => { e.stopPropagation(); document.body.classList.add('ui-hidden'); };
  document.querySelectorAll('[data-focus]').forEach(b =>
    b.onclick = () => { setFocus(b.dataset.focus); wakeUI(); });
  window.addEventListener('resize', () => {
    globe.width(window.innerWidth).height(window.innerHeight);
  });
}
/* Hide/show timeline bar (Bo, 2 Jan 2027): ▼ hides the bar so the whole
   map can be panned/seen (e.g. down to Crimea); ▲ tab at bottom brings
   it back. Applies to every detailed map. */
const DETAIL_BARS=[['cubaMapWrap','cubaMapBar',null],['iraqMapWrap','iraqTimeline','iraqTlHead'],
 ['iranMapWrap','iranTimeline','iranTlHead'],['israelMapWrap','israelTimeline','israelTlHead'],
 ['sudanMapWrap','sudanTimeline','sudanTlHead'],['ukraineMapWrap','ukraineTimeline','ukraineTlHead'],
 ['russiaMapWrap','russiaTimeline','russiaTlHead'],['yugoslaviaMapWrap','yugoslaviaTimeline','yugoslaviaTlHead']];
function resetTimelineBars(){
  for(const [wrapId,barId] of DETAIL_BARS){
    const bar=$(barId), wrap=$(wrapId); if(!bar||!wrap) continue;
    bar.classList.remove('tl-hidden');
    const tab=wrap.querySelector('.tlShowTab'); if(tab) tab.hidden=true;
    const btn=bar.querySelector('.tlHideBtn');
    if(btn){ btn.textContent='▼'; btn.setAttribute('aria-expanded','true'); }
  }
}
function initTimelineToggle(){
  for(const [wrapId,barId,headId] of DETAIL_BARS){
    const wrap=$(wrapId), bar=$(barId); if(!wrap||!bar||bar.querySelector('.tlHideBtn')) continue;
    const hideBtn=document.createElement('button');
    hideBtn.type='button'; hideBtn.className='tlHideBtn'; hideBtn.textContent='▼';
    hideBtn.title='Hide timeline'; hideBtn.setAttribute('aria-label','Hide timeline');
    hideBtn.setAttribute('aria-expanded','true');
    const head=headId?$(headId):bar;
    const closeBtn=head.querySelector('button[id$="MapClose"]');
    if(closeBtn) head.insertBefore(hideBtn,closeBtn); else head.appendChild(hideBtn);
    const showTab=document.createElement('button');
    showTab.type='button'; showTab.className='tlShowTab'; showTab.textContent='▲';
    showTab.title='Show timeline'; showTab.setAttribute('aria-label','Show timeline');
    showTab.hidden=true; wrap.appendChild(showTab);
    hideBtn.onclick=e=>{ e.stopPropagation();
      bar.classList.add('tl-hidden'); showTab.hidden=false;
      hideBtn.setAttribute('aria-expanded','false'); };
    showTab.onclick=e=>{ e.stopPropagation();
      bar.classList.remove('tl-hidden'); showTab.hidden=true;
      hideBtn.setAttribute('aria-expanded','true'); };
  }
}
initTimelineToggle();

init().catch(err => { console.error(err);
  $('question').innerHTML='Globe could not start in this browser. <button type="button" onclick="location.reload()">Retry</button><br><small>'+(err&&err.message?err.message:err)+'</small>';
});
