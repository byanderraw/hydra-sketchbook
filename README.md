🌐 [Español](./README.es.md) | **English**

# hydra-sketchbook

Visual coding notebook, generative sketches, and experimental patches built with **[Hydra](https://hydra.ojack.xyz/)** (`hydra-synth`), focused on live coding, real-time visual synthesis, and audiovisual pipelines alongside tools like TouchDesigner and Resolume Arena.

## Sketches

| Preview | Sketch | Description | Links |
| :---: | :--- | :--- | :---: |
| <img src="./sketches/2026-12-5-color-pixelate-cam/2026-12-5-color-pixelate-cam.gif" width="180" alt="Color Pixelate Cam preview" /> | **[Color Pixelate Cam](./sketches/2026-12-05-color-pixelate-cam/README.md)**<br><sub>`2026-12-05`</sub> | Interactive webcam capture pixelated and distorted by a cursor-reactive Voronoi field with a continuous color gradient. | [Code](./sketches/2026-12-5-color-pixelate-cam/2026-12-5-color-pixelate-cam.js) · [Hydra](https://hydra.ojack.xyz/?sketch_id=9PSA4Z8iYfyxAxC9) |

## Repository Structure

```text
hydra-sketchbook/
├── README.md        # Main documentation & sketch index (English)
├── README.es.md     # Documentación e índice en español
├── sketches/        # Individual visual experiments (code, preview & notes)
├── sets/            # Structured sequences for live performance or video capture
├── modules/         # Reusable helper functions and custom modulators
└── bridges/         # Integration patches (OSC, NDI/Spout, TouchDesigner, Resolume)
