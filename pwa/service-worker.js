// 缓存名称，版本更新时更改此名称以清除旧缓存
const CACHE_NAME = 'weightloss-v1';

// 需要缓存的资源列表
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/script.js',
  '/pages/knowledge.html',
  '/pages/tools.html',
  '/pages/diet.html',
  '/pages/exercise.html',
  '/pages/community.html',
  '/pages/login.html',
  '/pages/register.html',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&display=swap',
  // 图片等外部资源可根据需要添加
];

// 安装阶段：缓存静态资源
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// 激活阶段：清理旧缓存
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 拦截网络请求，优先返回缓存，失败则请求网络
self.addEventListener('fetch', event => {
  // 只缓存同源请求，忽略第三方资源（如图片、API）
  if (event.request.url.startsWith(self.location.origin)) {
    event.respondWith(
      caches.match(event.request)
        .then(cachedResponse => {
          if (cachedResponse) {
            return cachedResponse;
          }
          return fetch(event.request)
            .then(response => {
              // 只缓存成功的响应
              if (response && response.status === 200) {
                const responseToCache = response.clone();
                caches.open(CACHE_NAME)
                  .then(cache => cache.put(event.request, responseToCache));
              }
              return response;
            });
        })
    );
  } else {
    // 对于第三方资源，直接网络请求，不缓存
    event.respondWith(fetch(event.request));
  }
});