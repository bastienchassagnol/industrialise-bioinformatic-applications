# Reproducibility: Nextflow and Snakemake

Code

This page is a placeholder. Two workflow managers will be written up here, side by side, for the same kind of bioinformatics job (several steps, files in, files out, rerun only what changed).

**Nextflow.** A dataflow language. Processes declare inputs and outputs. The engine schedules them, including on a container or a cluster.

**Snakemake.** A Python-like rule language. Each rule names its inputs, outputs, and the command that joins them. The engine builds the graph and runs what is missing.

The tutorial itself is not written yet. Containers for either tool belong with [Kubernetes](../reproducibility/kubernetes.llms.md). The checks that a workflow still does what it claims belong with the [testing pyramid](../reproducibility/index.llms.md).

## Reuse

MIT

## Citation

BibTeX citation:

``` quarto-appendix-bibtex
@online{untitled,
  author = {},
  title = {Reproducibility: {Nextflow} and {Snakemake}},
  url = {https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/reproducibility/nextflow-snakemake.html},
  langid = {en-GB}
}
```

For attribution, please cite this work as:

“Reproducibility: Nextflow and Snakemake.” n.d. <https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/reproducibility/nextflow-snakemake.html>.
