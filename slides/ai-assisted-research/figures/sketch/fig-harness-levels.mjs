// Six harnesses ordered from constrained to full control (after SIB slide 12).
import { canvas, ink, teal, peach, baby, grey } from "./sketch.mjs";

const W = 1600, H = 900, c = canvas(W, H, 11);
const steps = [
  { t: "NotebookLM", ex: ["Google"], sees: ["uploaded documents"], does: ["Q&A, audio overview"], ctl: "locked to a corpus" },
  { t: "Chat webapps", ex: ["ChatGPT, Claude.ai"], sees: ["uploaded files only"], does: ["web search, sandbox,", "remote MCP"], ctl: "vendor controls" },
  { t: "Self-hosted chat", ex: ["Open WebUI, LibreChat"], sees: ["uploads, local files"], does: ["MCP, tools you", "wire in"], ctl: "you pick model, tools" },
  { t: "LLM wiki", ex: ["Karpathy's pattern"], sees: ["a folder of", "Markdown notes"], does: ["search notes,", "write files"], ctl: "you, self-hosted" },
  { t: "Coding agents", ex: ["Cursor, Claude Code,", "Codex, Copilot"], sees: ["the project and", "the filesystem"], does: ["bash, MCP, skills,", "language server"], ctl: "you, on the machine" },
  { t: "Remote agents", ex: ["OpenClaw, Hermes, Pi"], sees: ["local files,", "shared drives"], does: ["bash, MCP, skills,", "scheduled jobs"], ctl: "runs on its own" },
];

c.text(60, 72, "Same model, six harnesses", { size: 40, weight: 700 });
c.text(60, 112, "What the model sees, what it can do, and who holds the controls", { size: 24, colour: grey });

const x0 = 60, cw = 238, gap = 18, base = 790;
steps.forEach((s, i) => {
  const x = x0 + i * (cw + gap), h = 360 + i * 38, y = base - h;
  const last = i === steps.length - 1;
  c.rect(x, y, cw, h, { fill: last ? baby : "#ffffff", fillStyle: "solid", stroke: last ? teal : ink, strokeWidth: last ? 3 : 2.2 });
  let ty = y + 42;
  c.text(x + 16, ty, s.t, { size: 27, weight: 700 }); ty += 32;
  c.text(x + 16, ty, s.ex, { size: 20, colour: grey }); ty += s.ex.length * 25 + 22;
  c.text(x + 16, ty, "sees", { size: 21, weight: 700, colour: teal }); ty += 26;
  c.text(x + 16, ty, s.sees, { size: 21 }); ty += s.sees.length * 26 + 18;
  c.text(x + 16, ty, "does", { size: 21, weight: 700, colour: teal }); ty += 26;
  c.text(x + 16, ty, s.does, { size: 21 });
  c.rect(x + 10, base - 58, cw - 20, 44, { stroke: peach, strokeWidth: 2 });
  c.text(x + cw / 2, base - 29, s.ctl, { size: 20, weight: 700, anchor: "middle" });
});

// our harness
const px = x0 + 5 * (cw + gap);
c.rect(px - 480, 140, 420, 86, { stroke: peach, fill: "#fbe3df", fillStyle: "solid", strokeWidth: 2.6 });
c.text(px - 270, 176, ["Ours: a Pi harness on the", "remote MMG cluster"], { size: 24, weight: 700, anchor: "middle" });
c.arrow(px - 56, 190, px + 40, 232, { stroke: peach });

c.arrow(80, 840, W - 70, 840, { strokeWidth: 3 });
c.text(W / 2, 880, "more control, more capability, and more risk", { size: 24, weight: 700, colour: teal, anchor: "middle" });

c.save(process.argv[2] ?? "fig-harness-levels-edit.svg");
