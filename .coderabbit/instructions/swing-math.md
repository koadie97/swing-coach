---
id: swing-math
name: Swing measurements
paths:
  - "index.html"
---

Review changes to the swing calculations for wrong numbers, not only for crashes. A wrong angle still looks believable on screen.

Flag a change that:

- Works for right-handed golfers but not left-handed ones. Lead and trail joints must follow the hand setting, and hip turn must keep the correct sign.
- Mixes degrees with radians, pixels with inches, or frame numbers with seconds.
- Assumes a fixed frame rate. Timing windows should scale with the detected `fps`.
- Can divide by zero, read outside the frame list, or use a frame where no body was found.
- Breaks the order takeaway, then top, then impact.
- Changes a "good range" so the text shown no longer matches the limits passed to `band()`.

When a formula changes, work one example through and say what the result should be.
