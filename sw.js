var CACHE='mg-cache-v1';
var ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS);}));});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.filter(function(k){return k!==CACHE;})
   .map(function(k){return caches.delete(k);}));}));});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(
  caches.match(e.request,{ignoreSearch:true}).then(function(hit){
   if(hit)return hit;
   return fetch(e.request).then(function(resp){
    if(resp&&resp.status===200&&e.request.url.indexOf(self.location.origin)===0){
     var cl=resp.clone();caches.open(CACHE).then(function(c){c.put(e.request,cl);});}
    return resp;
   }).catch(function(){return caches.match('./index.html');});
  }));});
