// Service Worker: macht das Spiel offline spielbar.
// Netz zuerst (online immer der neueste Stand), sonst aus dem Zwischenspeicher.
// Bei neuen Dateien: Liste FILES ergänzen und VERSION hochzählen.
const VERSION='ferspaetet-1';
const FILES=['./','index.html','manifest.json','css/spiel.css',
  'js/finale-schulleitung.js',
  'js/geheimlevel-bolzplatz.js',
  'js/geheimlevel-kasse.js',
  'js/grundlagen.js',
  'js/kapitel1-wilhelmstrasse.js',
  'js/kapitel2-sekretariat.js',
  'js/kapitel3-becker.js',
  'js/kapitel3-hausaufgaben.js',
  'js/kapitel4-pause.js',
  'js/kapitel5-mathe.js',
  'js/kapitel6-englisch.js',
  'js/kapitel7-sport.js',
  'js/kapitel8-informatik.js',
  'js/menue.js',
  'js/musik.js',
  'js/start.js',
  'js/zwischensequenzen.js',
  'js/zwischenspiel-kiosk-lauf.js',
  'js/zwischenspiel-kiosk.js',
  'js/zwischenspiel-toilette.js',
  'icons/icon-180.png','icons/icon-192.png','icons/icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js',
  'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{}))))
  .then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
