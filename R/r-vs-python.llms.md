# R versus Python

Code

Same model, different glue. This chapter is a map, not a winner.

## 1 What stays the same

- Next-token sampling, tool round-trips, RAG, MCP, and agent loops are **language-agnostic**.
- You still owe the model a schema if you want a rectangle.
- Secrets live in the environment, never in the repo.

## 2 What usually differs

| Job | R (this course) | Python (this course) |
|----|----|----|
| Chat + tools | [`ellmer`](https://ellmer.tidyverse.org/) | Anthropic / OpenAI SDK (see [`tool_calling.py`](../python/llm-tool-calling/tool_calling.py)) |
| Structured extract | `ellmer` types → tibble | JSON schema / Pydantic |
| Evals | [`vitals`](https://vitals.tidyverse.org/) | Inspect, custom pytest |
| MCP server | Possible, less common in class | `mcp` FastMCP lab |
| RAG over PDFs | `ragnar`, `tidyllm`, or call Python | LangChain / LlamaIndex / plain embeddings |
| Agent host | Positron / Cursor calling R | Cursor / Claude Code (often Python-first) |
| Rectangles after extract | `dplyr` / modelling as usual | `pandas` / `polars` |

R shines when the **downstream** work is statistical and the LLM is a parser. Python shines when you need the MCP ecosystem, vector stores, or the same language as the agent host.

## 3 Suggested pairing in class

1.  Implement `today` + `multiply` in both languages. Diff the transcripts.
2.  Expose `pwd` via MCP (Python) and call it from Cursor; then register an equivalent tool only inside `ellmer` (no MCP). Notice which tools the **IDE** can see.
3.  Optional RAG mini-lab (either language): chunk this site’s `theory/` folder, ask a question that is answered only in the MCP section of [MCP, RAG, and agents](../theory/tools-vs-agents.llms.md), and inspect retrieved chunks.

## 4 Further reading

- Hadley Wickham, [A no bullshit guide to LLMs](https://tidydesign.substack.com/p/a-no-bullshit-guide-to-llms)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [ellmer](https://ellmer.tidyverse.org/)
- ByteByteGo figure in [MCP, RAG, and agents](../theory/tools-vs-agents.llms.md)

## Reuse

MIT

## Citation

BibTeX citation:

``` quarto-appendix-bibtex
@online{untitled,
  author = {},
  title = {R Versus {Python}},
  url = {https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/R/r-vs-python.html},
  langid = {en-GB}
}
```

For attribution, please cite this work as:

“R Versus Python.” n.d. <https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/R/r-vs-python.html>.
