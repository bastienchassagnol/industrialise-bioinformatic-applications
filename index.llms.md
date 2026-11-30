# Welcome

Code

These notes are a **draft course** on large language models (LLMs). The first half is conceptual. The second half is practical: the same ideas in Python, then in R, then a side-by-side comparison.

The site uses a top navigation bar, one menu per theme, in the Quarto **website** pattern. The directory layout still follows [BAUDOTlab/teaching_material](https://github.com/BAUDOTlab/teaching_material). A plain-text copy of each page is written beside the HTML (`llms.txt` and `*.llms.md`) so an agent can read the course without the navigation chrome.

## 1 How to read this site

1.  **Theory.** Tokens, next-token prediction, and why models hallucinate ([LLM basics](theory/llm-basics.llms.md)). Then three patterns that are often confused: MCP, RAG, and agents ([Tools versus agents](theory/tools-vs-agents.llms.md)).
2.  **Hosted tools.** ChatGPT companions, a short GPT shortlist, and `$` skills ([Pre-existing AI tools](tools/chatgpt-companions.llms.md)).
3.  **Python.** Tool calling, a minimal MCP server, [Claude Code](python/claude-code.llms.md) in that same tree, then [tabular foundation models](python/tabular-foundation-models.llms.md).
4.  **R.** A condensed `ellmer` workshop, adapted from Hadley Wickham’s [A no bullshit guide to LLMs](https://tidydesign.substack.com/p/a-no-bullshit-guide-to-llms) (useR! 2025 / Tidy Design, 2026), then R versus Python.
5.  **Prompts.** A [prompt library](prompts/index.llms.md) you can filter by category (slides, mathematics, research).
6.  **Talk.** [AI-assisted research and coding](slides/ai-assisted-research/index.llms.md), a 30-slide seminar on what to delegate to a model.
7.  **Reproducibility.** The [testing pyramid](reproducibility/index.llms.md), then [Kubernetes](reproducibility/kubernetes.llms.md). GitHub Actions, Nextflow, and Snakemake are named and still to be written.

Live API calls are **not** evaluated at render time. Copy the chunks into your own session after you have set a provider key.

``` default
%%{init: {'theme': 'sandstone'}}%%
flowchart TD
  T["Theory: how LLMs work"] --> P["Patterns: RAG, MCP, agents"]
  P --> H["Hosted tools: GPTs and skills"]
  H --> Py["Python: tools, MCP, TFMs"]
  H --> R["R: ellmer chat, structure, tools"]
  Py --> C["R versus Python"]
  R --> C
```

Figure 1: Course pipeline: theory, hosted tools, then two implementation tracks.

## 2 Build locally

From the repository root:

``` bash
quarto render          # HTML under docs/; refreshes _freeze/
quarto preview         # live HTML preview
```

Requirements: [Quarto](https://quarto.org/) 1.8 or newer. Executable pages are frozen locally (`_freeze/`, committed) so CI does not install `uv`, `renv`, or a TeX distribution. Lab scripts themselves: `uv sync` and `renv::restore()` on your machine only.

## 3 Repository map

``` text
.
├── theory/                 # conceptual pages
├── tools/                  # hosted ChatGPT / GPT Store
├── prompts/                # reusable prompts (listing)
├── reproducibility/        # tests, Kubernetes, CI, workflows
├── slides/                 # reveal.js seminar on AI-assisted research
├── config/
│   ├── skills/             # e.g. $maths-dollar
│   └── prompts/            # reusable system prompts
├── python/
│   ├── claude-code.qmd     # Claude Code in this tree
│   ├── llm-tool-calling/   # lab: provider SDK + tools
│   └── basic-mcp-server/   # lab: tiny MCP server
├── R/
│   └── llm-integration/    # lab: ellmer scripts
├── figures/                # shared images
├── _freeze/                # local computation cache (commit this)
└── docs/                   # rendered HTML (gitignored)
```

## Reuse

MIT

## Citation

BibTeX citation:

``` quarto-appendix-bibtex
@online{untitled,
  author = {},
  title = {Welcome},
  url = {https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/},
  langid = {en-GB}
}
```

For attribution, please cite this work as:

“Welcome.” n.d. <https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/>.
