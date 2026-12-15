---
id: iphone-video
name: iPhone video handling
paths:
  - "index.html"
---

The main users film swings on an iPhone and open the app in Safari. Review changes to video loading, seeking, playback and export with that in mind.

Flag a change that:

- Creates or replaces the video element without keeping it attached to the page, muted and inline (`playsinline`), or without calling `load()` after setting `src`.
- Treats a slow load as a permanent failure. A video that becomes ready after a "still opening" message must still enable the Analyse button.
- Lets events from a previously chosen video affect the current one. Handlers should confirm their video is still the active one.
- Leaves the user with no visible message when a video is slow, unsupported (HEVC outside Safari) or fails to open.
- Uses a browser API without a fallback when Safari may not support it, such as `requestVideoFrameCallback` or a specific `MediaRecorder` format.
- Creates object URLs that are never revoked.
