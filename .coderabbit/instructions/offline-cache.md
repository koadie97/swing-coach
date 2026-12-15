---
id: offline-cache
name: Offline cache
paths:
  - "sw.js"
  - "index.html"
---

The service worker stores the app and its large tracker files so the app works offline. Mistakes here can leave people stuck on an old version.

Flag a change that:

- Could keep serving an old page to someone who is online after a deploy.
- Breaks opening the app offline after a successful first visit.
- Lists a file in `FILES` that does not exist in the repository. One missing file makes the whole install fail.
- Adds a file the app needs at run time without adding it to `FILES`.
- Stores failed or error responses in the cache.
