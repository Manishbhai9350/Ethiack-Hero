import { CanvasTexture, LinearFilter } from "three";

/**
 * Draws `colors` (array of Vector3 or [r,g,b] 0–255) as a horizontal
 * strip on an offscreen canvas and returns a CanvasTexture.
 */
export function createPaletteTexture(
  rows,
) {
  // rows[0] = top, rows[1] = middle, rows[2] = bottom
  const cols = rows[0].length;
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows.length;
  const ctx = canvas.getContext("2d");

  rows.forEach((row, y) => {
    row.forEach((entry, x) => {
      const v = entry.value;
      ctx.fillStyle = `rgb(${(v.x * 255) | 0},${(v.y * 255) | 0},${(v.z * 255) | 0})`;
      ctx.fillRect(x, y, 1, 1);
    });
  });

  const tex = new CanvasTexture(canvas);
  tex.minFilter = LinearFilter;
  tex.magFilter = LinearFilter;
  tex.needsUpdate = true;
  return tex;
}   