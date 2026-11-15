# MCP, RAG, and AI agents

Code

MCP, RAG, and agents are often sold as competing products. They are three **layers**. MCP is connectivity. RAG is retrieval. An agent is a control loop. One application can use all three.

The diagram below (ByteByteGo) is the course’s reference picture. Read the three columns left to right: plumbing, then a single grounded answer, then an iterative worker.

[![](../figures/RAGs-vs-AI-agents.jpg)](https://blog.bytebytego.com/)

Figure 1: Side-by-side architectures for MCP (hosts and servers), RAG (retrieve then generate), and AI agents (plan–act–observe).

## 0.1 From LLM to agentic AI

The stack is easier to remember as four layers than as product names. [Figure 2](#fig-llm-rag-agentic) (ByteByteGo) shows how each layer adds machinery beyond the previous one.

[![](../figures/bytebytego-llm-rag-agent-agentic.jpg)](https://blog.bytebytego.com/)

Figure 2: LLM, RAG, AI agent, and agentic AI architectures (ByteByteGo).

**LLM.** The model takes a user prompt and generates a response from learned parameters, predicting **tokens** one at a time. There is no external retrieval and no tool loop — only prompt in, text out.

**RAG.** The user query goes to a **retriever** before the LLM. The retriever fetches relevant chunks from an indexed knowledge base and passes them with the query. The answer is **grounded** in that context, but grounding does **not** guarantee correctness if the index or retrieval step fails.

**AI agent.** The system has a **goal** and tracks **task state**. It can plan, call tools, observe results, and repeat until the goal is met. That feedback loop is what separates an agent from a single chat reply.

**Agentic AI.** One or more agents coordinate toward a **shared objective** through planning, tool use, and feedback. An **orchestration** layer schedules agents and workflows; they read and write **shared state** and call tools in the environment.

> **NOTE:**
>
> **Single-agent system.** One reasoning LLM that plans, picks a tool, and loops on its own until the task is done. Use a single agent when:
>
> - the task is a clear, linear sequence
> - one agent can hold the whole problem in its head
> - you want something simple to build and easy to debug
>
> **Multi-agent system.** An orchestrator that splits a task into subtasks and routes each one to a specialised agent. Use multi-agent when:
>
> - subtasks can run in parallel
> - one agent writes and another independently verifies the work
> - the problem is too big for one agent to coordinate alone
>
> Single agents are cheaper and easier to build, but they hit a ceiling on complex work. Multi-agent systems are more capable and more reliable, but they add coordination cost. Start with a single agent. Move to multi-agent only when context or reliability become the bottleneck.

[Figure 3](#fig-single-multi) (ByteByteGo) draws the same split: one control loop above, an orchestrator and specialist agents below.

[![](../figures/single-vs-multi-agent.jpg)](https://blog.bytebytego.com/)

Figure 3: Single-agent architecture (one reasoning loop and one tool) versus multi-agent architecture (orchestrator, research agents, writer, and verifier) (ByteByteGo).

## 0.2 Tool access: function calling versus MCP

Both patterns let an LLM **choose a tool** and let the **runtime** execute it, then return results so the model can finish the answer. The difference is **where** the function runs and **how** it is wired.

[![](../figures/bytebytego-mcp-vs-function-calling.jpg)](https://blog.bytebytego.com/)

Figure 4: Function calling (local functions on the user’s machine) versus MCP (remote servers).

In **local function calling**, tools are implemented in **your** application (or notebook). The runtime executes them on the user’s machine and passes structured results back to the LLM.

In **MCP**, tools can live on a **remote server**. The host follows the MCP protocol: discover tools, route calls, and return results across process or network boundaries — the pattern in [Section 0.3](#sec-mcp) and the Python [basic MCP server](../python/basic-mcp-server.llms.md) lab.

## 0.3 MCP: a standard way to plug tools in

MCP is an open standard protocol. It connects AI models to external tools and data sources. These can be APIs, databases, or apps like Gmail, Slack, or GitHub. So instead of you writing the integration or doing the integration for each of these applications separately, MCP basically gives you a standard way to connect to these systems.

In [Figure 1](#fig-mcp-rag-agents) the **host** (Claude Desktop, an IDE, an agent app) is an MCP **client**. It speaks one protocol to many MCP **servers**. Each server then does the proprietary work: call GitHub, query Postgres, read a folder.

That is why MCP shows up in this course after “tool calling” in Python. A tool is a function plus metadata. MCP is how that function is **discovered and invoked across process boundaries**, instead of being hard-wired into one notebook.

See the official specification at [modelcontextprotocol.io](https://modelcontextprotocol.io/). A minimal server lives in [`python/basic-mcp-server/`](../python/basic-mcp-server.llms.md).

``` default
%%{init: {'theme': 'sandstone'}}%%
flowchart TD
  H["MCP host: IDE, desktop, agent"] --> C["MCP client"]
  C -->|"MCP protocol"| SA["Server A: APIs"]
  C --> SB["Server B: database"]
  C --> SC["Server C: files"]
```

Figure 5: One protocol, many servers: hosts stay interchangeable; integrations live behind MCP servers.

## 0.4 RAG: fetch context when the question arrives

In RAG, the model pulls the fresh information when a query comes. And this is why the model does not have to make stuff up on its own, but instead it fetches the fresh information from external data sources, like docs, PDFs, and databases, to give the most up-to-date answer to the prompt.

The numbered path in the middle of [Figure 1](#fig-mcp-rag-agents) is a **request–response** pipeline:

1.  The user asks a question.
2.  A retriever searches an index (embeddings, lexical search, or both).
3.  Relevant **chunks** come back from the knowledge base.
4.  Question plus chunks go to the LLM.
5.  The LLM writes an answer grounded in that context.

### 0.4.1 Chunking large documents

Step 2 only works if sources were split into **chunks** when the index was built. Boundaries matter as much as embedding model choice: too large and the retriever dilutes the answer; too small and you lose the sentence that carried the definition. [Figure 6](#fig-chunking-strategies) (ByteByteGo) lists eight strategies — there is no one-size-fits-all.

[![](../figures/chunking-strategy.jpg)](https://blog.bytebytego.com/)

Figure 6: Eight chunking strategies for RAG: fixed-size, recursive, document-based, semantic, LLM-based, agentic, late chunking, and hierarchical (ByteByteGo).

**Fixed-size.** Cuts text every fixed number of tokens, with a small overlap.

**Recursive.** Splits on paragraphs first, falling back to lines then words and characters only when a piece is still too big.

**Document-based.** Splits wherever the document already marks a break — a heading, a chapter, an HTML tag — so a Markdown file can become one chunk per section on its own.

**Semantic.** Embeds each sentence, checks its similarity to the one before it, and starts a new chunk when that similarity drops. This finds real topic shifts instead of guessing by length.

**LLM-based.** Asks an LLM to rewrite the text as standalone propositions, one idea per line, and turns each into a chunk — high quality but expensive across a large corpus.

**Agentic.** An AI agent reads each document, decides what it is (code, contract, table), and picks the chunking method for that file instead of one rule for everything.

**Late chunking.** Runs the full document through an embedding model, then applies normal split boundaries and mean-pools within each boundary to create chunk embeddings.

**Hierarchical.** Breaks the document into layers — sections, paragraphs, then sentences — and indexes them with parent–child links so retrieval can zoom in or out.

> **NOTE:**
>
> In the IDE, much “RAG” is **@-attached context**: you point the agent at files or folders instead of querying a separate vector store. The host still has to **fit** that material into the token budget, so you customise *how* the agent reads attached corpora:
>
> - Name **document roles** (course theory, API spec, lab script) and which paths are canonical.
> - Prefer **document-based** or **hierarchical** reading for structured Markdown: headings first, then the paragraph that answers the question.
> - Reserve **fixed-size** or **recursive** splits for offline indexing (PDF dumps, scraped HTML) in the Python labs.
> - When attachments are huge, ask for a **narrower** `@` scope before the model guesses from a partial view.
>
> **Skill or rule?** Use a **project rule** (`.cursor/rules/…`) for stable defaults: where docs live, how to prioritise `@` context, and when to request a smaller attachment. Rules stay short and apply whenever you work in the repo. Use a **project skill** (`.cursor/skills/…`) when chunking is a **repeatable workflow** — choose a strategy per file type, run pre-processing scripts, rebuild embeddings, smoke-test retrieval. Skills suit multi-step procedures; rules suit everyday habits. For teaching with mostly `@`-driven context, start with a **rule**; add a **skill** once you automate offline indexing outside the chat.

RAG does not, by itself, let the model send an email or delete a file. It changes **what is in the prompt**. If the index is stale, the answer is stale. If retrieval misses the right passage, the model may still invent a fluent gap-filler — which is why citations and chunk inspection belong in any serious RAG lab.

## 0.5 Agents: pursue a goal, not a single reply

An AI agent is kind of an AI system where the agent performs the task autonomously and takes the decisions. And then making sure everything is working fine, instead of a chatbot, which is really a request-response.

The right-hand column of [Figure 1](#fig-mcp-rag-agents) is a loop: **goal → plan → act → observe → re-plan**, until a stopping condition. The “act” step is tool use against APIs, files, apps, databases, or memory.

Hadley Wickham’s one-line definition is enough for the R lab: an agent is a chatbot with at least one **read** tool and one **write** tool ([A no bullshit guide to LLMs](https://tidydesign.substack.com/p/a-no-bullshit-guide-to-llms)). Listing files then deleting CSVs is already an agent — and already a security problem. Treat “YOLO” file deletion as a teaching example, not a production pattern.

``` default
%%{init: {'theme': 'sandstone'}}%%
flowchart LR
  G["Goal"] --> P["Plan"]
  P --> A["Act with tools"]
  A --> O["Observe"]
  O --> R{"Done?"}
  R -->|no| P
  R -->|yes| X["Result"]
```

Figure 7: Agent control loop: choose an action, observe the environment, update the plan.

### 0.5.1 How to choose

| Need | Pattern |
|----|----|
| The answer lives in *your* documents | RAG |
| The model must call *many* existing apps | MCP (or equivalent tool gateway) |
| The task needs several steps and checks | Agent loop |
| One shot: classify, extract, rewrite | Plain chat (maybe structured output) |

Compose rather than pick a camp. A coding agent in Cursor is an agent host that speaks MCP to servers; it may also RAG over the repository. A RAG chatbot with no tools is still just request–response.

The Python chapters implement a **tool** and an **MCP server**. The R chapter implements the same ideas inside `ellmer`.

## Perspectives

## Deep literature review research with agents

[Figure 8](#fig-deep-research) (ByteByteGo) is the same path as the list: plan the question, hand pieces to sub-agents, then synthesise and cite.

[![](../figures/deep-research-agents.jpg)](https://blog.bytebytego.com/)

Figure 8: How an LLM uses sub-agents for deep research: plan, tool calls in a sandbox, then a synthesiser and a citation agent (ByteByteGo).

1.  **Understand the question and make a plan.** It starts with the query, for example “Analyse the competitive landscape of AI agents in 2026.” The system does not dive in blindly. It may ask clarifying questions, then generate a plan and break the question into smaller tasks.
2.  **Sub-agents do the work.** Each task goes to a sub-agent with one job. One of them might be asked for the latest Nvidia earnings. It chooses tools: search the web, open a page, or run code on the data. The calls go through a secure layer of APIs and services.
3.  **Put it together.** A synthesiser agent aggregates the results, names the themes, plans an outline, and drops duplicate material. A citation agent links each claim to its source and formats the reference. The result is a cited final output.

## Guardrails for agents

[Figure 9](#fig-guardrails) (ByteByteGo) is the production path those five checks sit on: reject at the gateway, fall back on unsafe input, block an unauthorised tool, and send a high-risk action to a person.

[![](../figures/guardrail-agent.jpg)](https://blog.bytebytego.com/)

Figure 9: Twelve production guardrails around an agent loop, from authentication to output checks, with audit logs (ByteByteGo).

- **Input screening.** Every user request is scanned for prompt injection, sensitive data, and off-scope topics before the model sees it. Unsafe inputs return a fallback message.
- **Context verification.** Retrieved passages are checked for relevance, and the text passed into the prompt is sanitised, so a retrieved page cannot rewrite the instructions.
- **Response generation.** The LLM reasons only over verified context.
- **Output validation.** Every response is checked for groundedness, format, and safety before it leaves the system. Failures trigger up to two retries, then a safe fallback.
- **Operational controls.** A final layer enforces limits, logs every call, and routes low-confidence or high-risk actions to humans.

## Reuse

MIT

## Citation

BibTeX citation:

``` quarto-appendix-bibtex
@online{untitled,
  author = {},
  title = {MCP, {RAG,} and {AI} Agents},
  url = {https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/theory/tools-vs-agents.html},
  langid = {en-GB}
}
```

For attribution, please cite this work as:

“MCP, RAG, and AI Agents.” n.d. <https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/theory/tools-vs-agents.html>.
