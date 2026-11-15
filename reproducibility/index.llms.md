# Reproducibility: the testing pyramid

Code

Containers, continuous integration, and a workflow manager are how a bioinformatics analysis stays rerunnable after the laptop that built it is gone. This section collects those habits. Kubernetes is the container page that is written out. GitHub Actions, Nextflow, and Snakemake are named here and filled in later.

Tests come first, because a pipeline that cannot say what “the same result” means is not reproducible. The [testing pyramid](https://blog.bytebytego.com/) (ByteByteGo) is the usual split: most tests are small and cheap, and only a few walk the whole system.

[![](../figures/testing-pyramid.jpg)](https://blog.bytebytego.com/)

Figure 1: The testing pyramid: unit tests at the base, integration tests in the middle, end-to-end tests at the tip (ByteByteGo).

## 1 Three layers

**Unit tests** (about 70–80% of the suite). These are the base of the pyramid. They are fast, isolated, and cheap to write and keep. They test one function, method, or component. Execution is under a second.

**Integration tests** (about 15–20%). These check that components work together: an API, a database, an external service. They are slower than unit tests and need more setup. Execution is on the order of seconds.

**End-to-end tests** (about 5–10%). These simulate a real user flow from start to finish across the full system. They are expensive to write and maintain, and they tend to be slow (minutes).

Cost, development effort, and maintenance all rise toward the tip of [Figure 1](#fig-testing-pyramid). That is why the wide base is unit tests.

## 2 Tools already in this course

The Python labs use `pytest` for unit tests. The R lab uses `testthat`. Neither page here adds a new suite. The pyramid is the rule for where a new test should sit: one function at the base, a service boundary in the middle, a full run only when the cheaper layers cannot catch the failure.

## Reuse

MIT

## Citation

BibTeX citation:

``` quarto-appendix-bibtex
@online{untitled,
  author = {},
  title = {Reproducibility: The Testing Pyramid},
  url = {https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/reproducibility/},
  langid = {en-GB}
}
```

For attribution, please cite this work as:

“Reproducibility: The Testing Pyramid.” n.d. <https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/reproducibility/>.
