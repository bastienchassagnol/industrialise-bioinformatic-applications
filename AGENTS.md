# Agent orientation (industrialise-bioinformatic-applications)

This repository is a Quarto website: a short course on large language
models, tools, and agents. Pages, the navbar, and `project.render` stay
in step. `docs/` is the rendered site and is gitignored.

## Figures in `slides/ai-assisted-research/`

For that deck only, the usual figure order in `scientific-figures` is relaxed.
Elsewhere in this repository the rule is unchanged.

1. **TikZ first.** Schematics are `standalone` sources under
   `slides/ai-assisted-research/figures/`, built SVG-first as in
   `latex-scientific` (editable SVG, then a portable SVG). Prefer these
   for workflows, boundaries, and staged arguments.
2. **Reuse** the copied bundle maps in
   `slides/ai-assisted-research/images/` (`rules-map.svg`,
   `skills-map.svg`) when the slide is about the rules or the skills.
3. **Generated pictures are allowed** when a schematic would not carry the
   point (a metaphor, a whiteboard contrast). Draw them in an **Excalidraw**
   style: rough marker, off-white ground, a few flat colours, no
   photorealism. Say in the alt text that the picture is generated.
   Never generate a data plot, a statistical display, a micrograph, or
   anything offered as evidence. Auslander rule 1 still applies to results.

## Emoji and preview links in `slides/ai-assisted-research/`

- **Emoji:** the deck sets `from: markdown+emoji`. Write GitHub
  shortcodes (`:robot:`, `:white_check_mark:`), never pasted Unicode;
  the list is the
  [emoji cheat sheet](https://gist.github.com/rxaviers/7360908). One
  emoji per slide title or card heading at most; none in figures, code,
  or alt text. Check the render: an unknown shortcode stays as literal
  text.
- **Preview links:** `preview-links: true` opens links in an iframe. Sites
  that refuse framing (GitHub, arXiv, Mintlify docs, PLoS) get
  `{preview-link="false"}` after the link.
