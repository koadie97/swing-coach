---
id: cache-version
name: Cache version bumped
paths:
  - "index.html"
  - "manifest.json"
  - "icon-*.png"
  - "vision_bundle.mjs"
  - "wasm/**"
  - "*.task"
  - "sw.js"
mode: warning
---

Check that installed copies of the app will pick up this pull request.

Compare the pull request with its base branch. Look at the `FILES` list and the `VERSION` constant in `sw.js`.

Pass if no file listed in `FILES` changed and the `FILES` list itself did not change.
Pass if any of those changed and `VERSION` has a different value from the base branch.
Fail if any of those changed and `VERSION` is the same as on the base branch. Name the changed files and the current `VERSION` value.
