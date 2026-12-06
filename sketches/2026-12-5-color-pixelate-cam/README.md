
🌐 [Español](./README.es.md) | **English**

# Color Pixelate Cam

> **Date:** `2026-12-05` · **Category:** Sketch / Interactive  
> **Live link:** [Open in Hydra Web](https://hydra.ojack.xyz/?sketch_id=9PSA4Z8iYfyxAxC9)

![Preview de Color Pixelate Cam](./2026-12-5-color-pixelate-cam.gif)

## Description

Interactive visual study that takes a live webcam feed and turns it into a pixelated mosaic with organic displacement and continuous color shifting. Moving the cursor across the canvas drives a Voronoi and noise field that agitates and distorts the captured silhouette.

## Technique & Node Flow

1. **Capture & preprocessing:** Initializes the webcam (`s0.initCam()`), lowers brightness (`.brightness(-0.3)`), and boosts contrast (`.contrast(1.5)`) to carve out clear silhouettes before colorization.
2. **Interactive distortion:** Builds a modulation field (`shaking`) by combining `noise()` with a `voronoi()` pattern whose scroll offset (`scrollX`, `scrollY`) responds in real time to cursor coordinates (`mouse.x`, `mouse.y`).
3. **Pixelation & chromatic shift:** Applies `.pixelate(80, 50)` to create a coarse grid and adds (`.add()`) a `gradient()` whose `hue` rotates continuously over `time`.

## Technical Details

- **Key functions:** `initCam()`, `noise()`, `voronoi()`, `modulate()`, `pixelate()`, `gradient()`, `hue()`
- **Inputs / interactivity:** Webcam (`s0`) and cursor position (`mouse.x` / `mouse.y`).

## How to Run

1. Open the [Hydra web editor](https://hydra.ojack.xyz/) and grant webcam permissions in your browser.
2. Paste the contents of [`./sketch.js`](./sketch.js) into the editor.
3. Evaluate the sketch (`Ctrl + Shift + Enter`) and move your cursor across the canvas.