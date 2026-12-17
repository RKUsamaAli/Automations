# Tranzlo reels: rules

Every reel in this folder follows these rules. Check them before recording.

1. **No series label on screen.** No "Hospital Problem #1", "#2" or any episode number. The top bar shows only the Tranzlo logo.
2. **No "example" label on screen.** Figures are dummy, but the video never says "Example figures" or "Sample data".
3. **No voice until asked.** Reels are graphics only; the voice is added later, when the owner says so.
4. **Only real features.** Every step must be something Tranzlo does today (check the product notes). No invented alerts or screens.
5. **Format.** 1080 × 1920, 30 fps, about 76 s; brochure colours; Roman-Urdu headlines, English captions; structure: hook with a lost number → three "Pata nahi" questions → how big players do it → seven steps building one screen → the number fixed → owner's phone → "Demo ke liye DM karein".

## Making a reel
- `index.html` is the animation; every frame is drawn from one time value (`renderAt(t)`), so recording is exact.
- `node stills.js <dir> <t1> <t2> ...` saves still frames for checking.
- `node record.js <out.mp4>` renders all frames and encodes the MP4 (about 2 minutes).
