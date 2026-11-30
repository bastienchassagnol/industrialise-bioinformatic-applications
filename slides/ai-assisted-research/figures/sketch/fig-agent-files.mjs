// Where Claude Code and Cursor read each layer, and what agent-sync writes.
import { canvas, ink, teal, peach, baby, grey } from "./sketch.mjs";

const W = 1600, H = 920, c = canvas(W, H, 23);
const MONO = "DejaVu Sans Mono";

c.rect(470, 30, 660, 92, { fill: "#fbe3df", fillStyle: "solid", stroke: peach, strokeWidth: 2.6 });
c.text(800, 68, "One bundle in git: ubuntu-genesis", { size: 28, weight: 700, anchor: "middle" });
c.text(800, 104, "agent-sync copies it to both tools", { size: 23, anchor: "middle", colour: grey });
c.arrow(620, 124, 600, 196);
c.arrow(980, 124, 1010, 196);

const xL = 60, wL = 230, xA = 310, xB = 950, wC = 610, y0 = 205, rh = 116;
c.text(xA + wC / 2, y0 + 30, "Claude Code", { size: 32, weight: 700, anchor: "middle", colour: teal });
c.text(xB + wC / 2, y0 + 30, "Cursor", { size: 32, weight: 700, anchor: "middle", colour: teal });

const rows = [
  ["Instructions", ["~/.claude/CLAUDE.md", "CLAUDE.md, else AGENTS.md"], ["User Rules, in Settings", "AGENTS.md"], false],
  ["Rules", ["~/.claude/rules/*.md", ".claude/rules/*.md"], ["~/.cursor/rules/*.mdc", ".cursor/rules/*.mdc"], true],
  ["Skills", ["~/.claude/skills/<name>/", ".claude/skills/<name>/"], ["~/.cursor/skills/<name>/", ".cursor/skills/<name>/"], true],
  ["Hooks", ["~/.claude/settings.json", ".claude/settings.json"], ["~/.cursor/hooks.json", ".cursor/hooks.json"], false],
  ["MCP servers", ["~/.claude.json", ".mcp.json"], ["~/.cursor/mcp.json", ".cursor/mcp.json"], false],
];
rows.forEach(([lab, a, b, synced], i) => {
  const y = y0 + 52 + i * rh;
  c.text(xL + wL - 14, y + 62, lab, { size: 27, weight: 700, anchor: "end" });
  for (const [x, cell] of [[xA, a], [xB, b]]) {
    c.rect(x, y, wC, rh - 14, synced
      ? { fill: baby, fillStyle: "solid", stroke: teal, strokeWidth: 2.6 }
      : { fill: "#ffffff", fillStyle: "solid" });
    c.text(x + 18, y + 40, "you", { size: 20, weight: 700, colour: grey });
    c.text(x + 18, y + 80, "repo", { size: 20, weight: 700, colour: grey });
    const mono = (t) => !t.includes(" ") || t.startsWith("CLAUDE");
    c.text(x + 90, y + 40, cell[0], { size: 22, font: mono(cell[0]) ? MONO : undefined });
    c.text(x + 90, y + 80, cell[1], { size: 22, font: mono(cell[1]) ? MONO : undefined });
  }
});
c.text(800, H - 22, "you: every project, in your home  ·  repo: this project, committed  ·  blue: written by agent-sync",
  { size: 22, anchor: "middle", colour: grey });

c.save(process.argv[2] ?? "fig-agent-files-edit.svg");
