🌐 **Español** | [English](./README.md)

# hydra-sketchbook

Cuaderno de código visual, bocetos generativos y *patches* experimentales creados con **[Hydra](https://hydra.ojack.xyz/)** (`hydra-synth`), enfocado en *live coding*, síntesis visual en tiempo real y flujos audiovisuales junto a herramientas como TouchDesigner y Resolume Arena.

## Sketches

| Preview | Sketch | Descripción | Enlaces |
| :---: | :--- | :--- | :---: |
| <img src="./sketches/2026-12-5-color-pixelate-cam/2026-12-5-color-pixelate-cam.gif" width="180" alt="Preview de Color Pixelate Cam" /> | **[Color Pixelate Cam](./sketches/2026-12-05-color-pixelate-cam/README.es.md)**<br><sub>`2026-12-05`</sub> | Captura de cámara pixelada y deformada por un campo Voronoi reactivo al cursor con gradiente cromático continuo. | [Código](./sketches/2026-12-5-color-pixelate-cam/2026-12-5-color-pixelate-cam.js) · [Hydra](https://hydra.ojack.xyz/?sketch_id=9PSA4Z8iYfyxAxC9) |

## Estructura del repositorio

```text
hydra-sketchbook/
├── README.md        # Documentación e índice principal (Inglés)
├── README.es.md     # Documentación e índice en español
├── sketches/        # Experimentos visuales individuales (código, preview y notas)
├── sets/            # Secuencias estructuradas para live performance o captura limpia
├── modules/         # Funciones auxiliares y moduladores reutilizables
└── bridges/         # Patches de integración (OSC, NDI/Spout, TouchDesigner, Resolume)
