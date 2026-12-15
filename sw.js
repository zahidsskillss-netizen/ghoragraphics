/* Ghora Graphics app — offline cache. Bump VERSION when you change files. */
var VERSION='gg-v2';
var CORE=['/','/index.html','/typing.html','/order-app.html','/manifest.webmanifest',
 '/icons/icon-192.png','/icons/icon-512.png','/icons/maskable-512.png','/icons/apple-touch-icon.png',
 '/fonts/GhoraLalezarPashto-Regular.woff2','/fonts/GhoraBadeenPashto-Regular.woff2','/fonts/GhoraLemonadaPashto-Regular.woff2',
 '/fonts/GhoraMarheyPashto-Regular.woff2','/fonts/GhoraMessiriPashto-Regular.woff2','/fonts/GhoraVibesPashto-Regular.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(VERSION).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==VERSION}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  if(/\/(voices|downloads|apps)\//.test(u.pathname)||r.headers.has('range'))return;
  if(r.mode==='navigate'||/\.html?$/.test(u.pathname)||u.pathname==='/'){
    e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(VERSION).then(function(x){x.put(u.pathname==='/'?'/':r,c)});return res})
      .catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('/')})}));return}
  e.respondWith(caches.match(r).then(function(m){var f=fetch(r).then(function(res){if(res.ok){var c=res.clone();caches.open(VERSION).then(function(x){x.put(r,c)})}return res}).catch(function(){return m});return m||f}));
});
