---
id: on-device-only
name: Swing data stays on device
paths:
  - "index.html"
  - "sw.js"
mode: warning
---

The app promises that swing videos are processed on the user's own device. Check that this pull request keeps that promise.

Pass if the changes add no code that sends the video, video frames, body landmarks, height or swing results to a server or third party.
Fail if the changes add such code, including through analytics, error reporting, form posts, beacons or WebSockets. Name the code and the data it sends.

Loading the app's own files, loading fonts, and saving a file to the user's device are allowed.
