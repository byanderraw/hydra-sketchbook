/**
 * TÍTULO:   Color Pixelate Cam
 * FECHA:    2026-12-05
 * LINK:     https://hydra.ojack.xyz/?sketch_id=9PSA4Z8iYfyxAxC9
 * NOTAS:    Cámara reactiva al cursor con voronoi + noise, pixelado y gradiente cromático continuo.
 */

// --- CÓDIGO ---
s0.initCam();

// Campo de agitación con el cursor
const shaking = noise(6, 0.4).modulate(
  voronoi(4, 0.2)
    .scrollX(() => 0.5 - (mouse.x / window.innerWidth) * 1.5)
    .scrollY(() => 0.5 - (mouse.y / window.innerHeight) * 1.5),
  1,
);

src(s0)
  .brightness(-0.3)
  .contrast(1.5)
  // Distorsión suave general
  .modulate(shaking, 0.1)
  .pixelate(80, 50)
  .add(gradient(0.8).hue(() => time * 0.08))
  .out(o0);
