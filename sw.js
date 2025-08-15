self.addEventListener("install", (event) => {
        event.waitUntil(
                caches.open("static").then((cache) => {
                        return cache.addAll(["./", "./src/master.css", "./assets/logo192.png"]);
                })
        );
});

self.addEventListener("fetch", (event) => {
        event.respondWith(
                caches.match(event.request).then((response) => {
                        return response || fetch(event.request);
                })
        );
        // console.log(`Intercepting fetch request for: ${event.request.url}`);
});