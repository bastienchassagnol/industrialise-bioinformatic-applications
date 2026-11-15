# Reproducibility: GitHub Actions

Code

This page is a placeholder. The live workflow in this repository still only renders the frozen Quarto site and publishes it. See [`.github/workflows/publish-quarto-book.yml`](https://github.com/bastienchassagnol/industrialise-bioinformatic-applications/blob/main/.github/workflows/publish-quarto-book.yml).

What will be written here later:

- Pin the R and Python packages the labs actually import.
- Run the [testing pyramid](../reproducibility/index.llms.md): unit tests on every push, integration tests when a service boundary changes, and an end-to-end run only when the cheaper layers are not enough.
- Keep executable Quarto chunks frozen, so the documentation job does not need `Rscript` or `uv` on the runner.

No extra workflow file is added with this page.

## Reuse

MIT

## Citation

BibTeX citation:

``` quarto-appendix-bibtex
@online{untitled,
  author = {},
  title = {Reproducibility: {GitHub} {Actions}},
  url = {https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/reproducibility/github-actions.html},
  langid = {en-GB}
}
```

For attribution, please cite this work as:

“Reproducibility: GitHub Actions.” n.d. <https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/reproducibility/github-actions.html>.
