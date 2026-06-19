const CACHE_NAME = 'my-app-v2';
const STATIC_CACHE = 'static-v2';
const DYNAMIC_CACHE = 'dynamic-v2';

// 정적 파일들 (Cache First 전략)
const staticAssets = [
    '/',
    '/index.html',
    '/offline.html',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css'
];

// 설치 이벤트
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then(cache => cache.addAll(staticAssets))
    );
});

// 활성화 이벤트 - 오래된 캐시 정리
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// 네트워크 요청 처리
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);

    // HTML 요청: Network First 전략
    if (request.headers.get('accept').includes('text/html')) {
        event.respondWith(
            fetch(request)
                .then(response => {
                    const copy = response.clone();
                    caches.open(DYNAMIC_CACHE)
                        .then(cache => cache.put(request, copy));
                    return response;
                })
                .catch(() => {
                    return caches.match(request)
                        .then(response => {
                            return response || caches.match('/offline.html');
                        });
                })
        );
    }
    // 정적 자산: Cache First 전략
    else {
        event.respondWith(
            caches.match(request)
                .then(response => {
                    return response || fetch(request)
                        .then(fetchResponse => {
                            const copy = fetchResponse.clone();
                            caches.open(DYNAMIC_CACHE)
                                .then(cache => cache.put(request, copy));
                            return fetchResponse;
                        });
                })
        );
    }
});
