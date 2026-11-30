// Minimal rough.js wrapper: hand-drawn shapes and live text, written as SVG.
import rough from "roughjs";
import { writeFileSync } from "node:fs";

export const ink = "#003660", teal = "#047c90", peach = "#df8073",
  baby = "#d2e3f3", paper = "#f7f7f7", grey = "#5f6368";
const FONT = "Comic Neue";

export function canvas(width, height, seed = 7) {
  const gen = rough.generator();
  const parts = [];
  let s = seed;
  const opt = (o) => ({ roughness: 1.3, bowing: 1, strokeWidth: 2.2, seed: s++, ...o });
  const push = (drawable) => {
    for (const p of gen.toPaths(drawable)) {
      parts.push(`<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill ?? "none"}"/>`);
    }
  };
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return {
    rect(x, y, w, h, o = {}) {
      push(gen.rectangle(x, y, w, h, opt({ stroke: ink, fillStyle: "hachure",
        hachureGap: 9, hachureAngle: -41, fillWeight: 1.4, ...o })));
    },
    line(x1, y1, x2, y2, o = {}) { push(gen.line(x1, y1, x2, y2, opt({ stroke: ink, ...o }))); },
    arrow(x1, y1, x2, y2, o = {}) {
      push(gen.line(x1, y1, x2, y2, opt({ stroke: teal, ...o })));
      const a = Math.atan2(y2 - y1, x2 - x1), L = 16;
      for (const d of [-0.45, 0.45]) {
        push(gen.line(x2, y2, x2 - L * Math.cos(a + d), y2 - L * Math.sin(a + d),
          opt({ stroke: o.stroke ?? teal, strokeWidth: o.strokeWidth ?? 2.2 })));
      }
    },
    // lines: array of strings; anchor start|middle|end
    text(x, y, lines, { size = 22, weight = 400, colour = ink, anchor = "start", gap = 1.25, font = FONT } = {}) {
      const arr = Array.isArray(lines) ? lines : [lines];
      arr.forEach((t, i) => parts.push(
        `<text x="${x}" y="${y + i * size * gap}" font-family="${font}" font-size="${size}" ` +
        `font-weight="${weight}" fill="${colour}" text-anchor="${anchor}">${esc(t)}</text>`));
    },
    save(file) {
      writeFileSync(file, `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n` +
        `<rect width="100%" height="100%" fill="${paper}"/>\n${parts.join("\n")}\n</svg>\n`);
    },
  };
}
