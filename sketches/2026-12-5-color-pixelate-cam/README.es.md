🌐 **Español** | [English](./README.md)

# Color Pixelate Cam

> **Fecha:** `2026-12-05` · **Categoría:** Boceto / Interactivo  
> **Enlace directo en Hydra:** [Abrir en Hydra Web](https://hydra.ojack.xyz/?sketch_id=9PSA4Z8iYfyxAxC9)

![Preview de Color Pixelate Cam](./2026-12-5-color-pixelate-cam.gif)

## Descripción

Exploración visual interactiva que toma la señal de la cámara web y la transforma en un mosaico pixelado con desplazamiento orgánico y transición continua de color. Al mover el cursor por la pantalla, un campo basado en patrones de Voronoi y ruido agita y distorsiona la silueta capturada.

## Técnica y flujo de nodos

1. **Captura y preprocesamiento:** Se inicializa la cámara (`s0.initCam()`) y se reduce el brillo (`.brightness(-0.3)`) mientras se aumenta el contraste (`.contrast(1.5)`) para marcar las sombras y siluetas antes de aplicar color.
2. **Distorsión interactiva:** Se construye un campo de modulación (`shaking`) combinando `noise()` con un patrón `voronoi()` cuyo desplazamiento (`scrollX`, `scrollY`) responde en tiempo real a las coordenadas del cursor (`mouse.x`, `mouse.y`).
3. **Pixelado y atmósfera cromática:** La imagen deformada pasa por `.pixelate(80, 50)` para crear una retícula marcada y se suma (`.add()`) a un `gradient()` cuyo matiz (`hue`) rota continuamente con `time`.

## Detalles técnicos

- **Funciones clave:** `initCam()`, `noise()`, `voronoi()`, `modulate()`, `pixelate()`, `gradient()`, `hue()`
- **Entradas / interactividad:** Cámara web (`s0`) y posición del cursor (`mouse.x` / `mouse.y`).

## Cómo ejecutarlo

1. Abre el [editor web de Hydra](https://hydra.ojack.xyz/) y otorga permisos de acceso a la cámara en tu navegador.
2. Copia el contenido de [`./sketch.js`](./sketch.js) en el editor.
3. Evalúa el código (`Ctrl + Shift + Enter`) y mueve el cursor sobre el lienzo para deformar el patrón.