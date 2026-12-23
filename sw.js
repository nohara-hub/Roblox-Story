// Blocky Story loader service worker (v1)
// Pehli baar site/part-00..36 (base64 zip ke hisse) download karke unzip karta hai,
// saari app files Cache Storage mein daalta hai, phir app/* cache se serve karta hai.
const VERSION = 'v3';
const CACHE = 'blocky-story-' + VERSION;
const PARTS = 37;
const SCOPE = self.registration.scope; // e.g. https://nohara-hub.github.io/Roblox-Story/
const APP_PREFIX = new URL('app/', SCOPE).pathname;

const MIME = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  svg: 'image/svg+xml',
  json: 'application/json; charset=utf-8',
  webmanifest: 'application/manifest+json; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
  gltf: 'model/gltf+json',
  glb: 'model/gltf-binary',
  bin: 'application/octet-stream',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  ico: 'image/x-icon',
  woff: 'font/woff',
  woff2: 'font/woff2',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  mp4: 'video/mp4',
  webm: 'video/webm',
};

function mimeFor(name) {
  const ext = name.split('.').pop().toLowerCase();
  return MIME[ext] || 'application/octet-stream';
}

async function broadcast(msg) {
  try {
    const cs = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
    for (const c of cs) c.postMessage(msg);
  } catch (e) { /* ignore */ }
}

// ---- base64 -> bytes (bade string ke liye slice karke) ----
function b64ToBytes(b64) {
  const clean = b64.replace(/\s+/g, '');
  const bin = atob(clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// ---- ZIP parse (central directory) + deflate-raw decompress ----
const FIX_CSS = `
@media(orientation:landscape){
#app:has(#stageWrap){display:grid;grid-template-columns:auto minmax(0,1fr) 290px;grid-template-rows:auto minmax(0,1fr)}
#app:has(#stageWrap)>header{grid-area:1/1;padding:4px;gap:4px}
#app:has(#stageWrap)>header .logo,#app:has(#stageWrap)>header h1{display:none}
#app:has(#stageWrap)>header button{min-height:44px;padding:4px 8px;font-size:13px}
#app:has(#stageWrap)>.toolbar{grid-area:1/2/2/4;padding:4px;gap:3px;min-width:0}
#app:has(#stageWrap)>.toolbar button{flex:1 0 auto;min-height:44px;padding:4px 3px;font-size:11px;border-radius:9px}
#app:has(#stageWrap)>#stageWrap{grid-area:2/1/3/3}
#app:has(#stageWrap)>.panel{grid-area:2/3;max-height:none;min-height:0}
#app:has(#stageWrap):not(:has(>.panel))>#stageWrap{grid-column:1/-1}
.sideBtns{flex-direction:row;gap:5px}
.sideBtns button{min-height:40px;padding:6px 9px;font-size:13px}
}
`;

async function unzipToCache(zipBytes, cache) {
  const dv = new DataView(zipBytes.buffer, zipBytes.byteOffset, zipBytes.byteLength);
  // End of central directory dhoondo (aakhri 64KB mein signature 0x06054b50)
  let eocd = -1;
  const minPos = Math.max(0, zipBytes.length - 65557);
  for (let i = zipBytes.length - 22; i >= minPos; i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('zip kharab hai (EOCD nahi mila)');
  const count = dv.getUint16(eocd + 10, true);
  let off = dv.getUint32(eocd + 16, true);
  const entries = [];
  const dec = new TextDecoder();
  for (let n = 0; n < count; n++) {
    if (dv.getUint32(off, true) !== 0x02014b50) throw new Error('zip kharab hai (central directory)');
    const method = dv.getUint16(off + 10, true);
    const compSize = dv.getUint32(off + 20, true);
    const nameLen = dv.getUint16(off + 28, true);
    const extraLen = dv.getUint16(off + 30, true);
    const commentLen = dv.getUint16(off + 32, true);
    const localOff = dv.getUint32(off + 42, true);
    const name = dec.decode(zipBytes.subarray(off + 46, off + 46 + nameLen));
    entries.push({ name, method, compSize, localOff });
    off += 46 + nameLen + extraLen + commentLen;
  }
  const files = entries.filter(e => e.name && !e.name.endsWith('/'));
  let done = 0;
  const BATCH = 16;
  for (let i = 0; i < files.length; i += BATCH) {
    await Promise.all(files.slice(i, i + BATCH).map(async (e) => {
      // Local header se data ki jagah nikalo
      if (dv.getUint32(e.localOff, true) !== 0x04034b50) throw new Error('zip kharab hai (local header)');
      const lNameLen = dv.getUint16(e.localOff + 26, true);
      const lExtraLen = dv.getUint16(e.localOff + 28, true);
      const dataOff = e.localOff + 30 + lNameLen + lExtraLen;
      const comp = zipBytes.subarray(dataOff, dataOff + e.compSize);
      let bytes;
      if (e.method === 0) {
        bytes = comp;
      } else if (e.method === 8) {
        if (typeof DecompressionStream === 'undefined') {
          throw new Error('ye browser purana hai, DecompressionStream nahi hai');
        }
        const stream = new Blob([comp]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        bytes = new Uint8Array(await new Response(stream).arrayBuffer());
      } else {
        throw new Error('zip method samajh nahi aaya: ' + e.method);
      }
      // FIX v3: phone ghumana (screen naam takra raha tha) + ek-line landscape layout
      if (/^assets\/index-.*\.js$/.test(e.name)) {
        bytes = new TextEncoder().encode(new TextDecoder().decode(bytes)
          .replace(/[\w$]+\.orientation\?\.lock/g, 'window.screen.orientation?.lock'));
      }
      if (/^assets\/index-.*\.css$/.test(e.name)) {
        bytes = new TextEncoder().encode(new TextDecoder().decode(bytes) + FIX_CSS);
      }
      // App apna sw.js register karne ki koshish karti hai (app/sw.js).
      // Uski jagah ye shim rakho taaki agar wo kabhi register ho jaye to
      // wo bhi cache se hi serve kare, network par 404 na maare.
      if (e.name === 'sw.js') {
        bytes = new TextEncoder().encode(APP_SW_SHIM);
      }
      const url = new URL('app/' + e.name, SCOPE).href;
      await cache.put(url, new Response(bytes, {
        headers: { 'Content-Type': mimeFor(e.name), 'Cache-Control': 'no-cache' },
      }));
    }));
    done += Math.min(BATCH, files.length - i);
    broadcast({ type: 'blocky-progress', phase: 'unzip', pct: Math.round(done / files.length * 100) });
  }
  return files.length;
}

const APP_SW_SHIM = `
const CACHE = '${CACHE}';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    let hit = await cache.match(e.request, { ignoreSearch: true });
    if (!hit && e.request.mode === 'navigate') {
      hit = await cache.match(new URL('index.html', self.registration.scope).href);
    }
    return hit || fetch(e.request);
  })());
});
`;

let loadingPromise = null;
async function ensureLoaded() {
  const cache = await caches.open(CACHE);
  const marker = await cache.match(new URL('app/index.html', SCOPE).href);
  if (marker) return 'cache';
  if (loadingPromise) return loadingPromise;
  loadingPromise = (async () => {
    broadcast({ type: 'blocky-progress', phase: 'download', pct: 0 });
    const texts = new Array(PARTS);
    let got = 0;
    const BATCH = 8;
    for (let i = 0; i < PARTS; i += BATCH) {
      await Promise.all(
        Array.from({ length: Math.min(BATCH, PARTS - i) }, (_, k) => i + k).map(async (n) => {
          const name = 'site/part-' + String(n).padStart(2, '0');
          const res = await fetch(new URL(name, SCOPE).href, { cache: 'no-cache' });
          if (!res.ok) throw new Error(name + ' download nahi hua (' + res.status + ')');
          texts[n] = await res.text();
          got++;
          broadcast({ type: 'blocky-progress', phase: 'download', pct: Math.round(got / PARTS * 100) });
        })
      );
    }
    const zipBytes = b64ToBytes(texts.join(''));
    await unzipToCache(zipBytes, cache);
    broadcast({ type: 'blocky-progress', phase: 'done', pct: 100 });
    return 'downloaded';
  })();
  try {
    return await loadingPromise;
  } finally {
    loadingPromise = null;
  }
}

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(ensureLoaded());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(n => n.startsWith('blocky-story-') && n !== CACHE)
      .map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'blocky-ensure') {
    const port = e.ports && e.ports[0];
    ensureLoaded()
      .then(() => port && port.postMessage({ ok: true }))
      .catch(err => port && port.postMessage({ ok: false, error: String(err && err.message || err) }));
  }
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_PREFIX)) return; // loader page + parts network se
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    let hit = await cache.match(e.request.url, { ignoreSearch: true });
    if (!hit && (url.pathname === APP_PREFIX || url.pathname === APP_PREFIX.slice(0, -1))) {
      hit = await cache.match(new URL('app/index.html', SCOPE).href);
    }
    if (hit) return hit;
    // Cache saaf ho gaya ho to dobara load karke dekho
    try {
      await ensureLoaded();
      hit = await cache.match(e.request.url, { ignoreSearch: true });
      if (hit) return hit;
      if (e.request.mode === 'navigate') {
        hit = await cache.match(new URL('app/index.html', SCOPE).href);
        if (hit) return hit;
      }
    } catch (err) { /* neeche network try hoga */ }
    return fetch(e.request);
  })());
});
