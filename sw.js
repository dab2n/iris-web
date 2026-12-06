/* Iris 서비스 워커 — '홈 화면에 추가'가 뜨게 하려고 둔다. 오프라인 보관이 목적이 아니다.
   그래서 네트워크 우선이다: 인터넷이 되면 언제나 새 파일을 쓰고, 끊겼을 때만 지난번 것을 꺼낸다.
   캐시가 낡아 붙는 사고가 제일 무서우므로 그 길을 아예 만들지 않는다. */
const CACHE = 'iris-shell-v1';

self.addEventListener('install', e => { self.skipWaiting(); });

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  /* 내 것이 아니거나(jsdelivr 서체), 읽기가 아니거나, 회의 데이터면 손대지 않는다 —
     data/ 와 version.txt 가 캐시에 얼면 '지운 회의가 되살아나는' 꼴이 된다 */
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/data/') || u.pathname.endsWith('version.txt')) return;

  e.respondWith((async () => {
    try {
      const r = await fetch(e.request);
      if (r.ok) (await caches.open(CACHE)).put(e.request, r.clone());
      return r;
    } catch (err) {
      /* 끊겼다 — 지난번에 받아 둔 것. 그것도 없으면 평소처럼 실패한다 */
      const c = await caches.match(e.request);
      if (c) return c;
      throw err;
    }
  })());
});
