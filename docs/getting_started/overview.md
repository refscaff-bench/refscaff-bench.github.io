# Overview

RefScaff-Bench measures how reference-based genome assembly scaffolders trade contiguity gains against structural misassemblies, artificial N-gap padding, and Biosynthetic Gene Cluster (BGC) recovery across bacterial isolates and metagenome-assembled genomes (MAGs).

## Benchmarked scaffolders

| Scaffolder | Algorithmic paradigm | Core mechanism |
| :--- | :--- | :--- |
| **MeDuSa** | Graph path-cover | Builds a weighted contig-adjacency graph from multiple reference alignments and computes a path cover. |
| **Multi-CSAR** | Algebraic rearrangements | Orders and orients contigs using algebraic genome rearrangement distances across multiple guide genomes. |
| **Ragout** | Breakpoint-graph synteny | Constructs an incomplete multi-color breakpoint graph from multi-scale synteny blocks to infer joins. |

## Repository topology

::::{tab-set}

:::{tab-item} Core & Portal
- **[core-framework](https://github.com/refscaff-bench/core-framework)**: Snakemake + Docker rules, NCBI/CAMI2 curation utilities, `auNGA_norm`, and Ceiling Closure Fraction (`CCF`) calculators.
- **[refscaff-bench.github.io](https://github.com/refscaff-bench/refscaff-bench.github.io)**: Astro landing portal (`/`), interactive experiment pages (`/projects/exp-01`..`04`), and this PyData Sphinx documentation (`/docs/`).
:::

:::{tab-item} Experiment Repositories
- **[exp-01-reference-count](https://github.com/refscaff-bench/exp-01-reference-count)**: `REF_05`, `REF_10`, `REF_15`, `REF_20` across 10 bacterial genera from 3,527 NCBI GenBank pairs.
- **[exp-02-phylogenetic-distance](https://github.com/refscaff-bench/exp-02-phylogenetic-distance)**: Strain vs. species guide panels calibrated with `pyANI-plus` ANIm (`96.29%`–`98.78%`).
- **[exp-03-tool-parameters](https://github.com/refscaff-bench/exp-03-tool-parameters)**: Hyperparameters and N-gap padding sensitivity (`2,811` vs. `39,844` N's/100 kbp).
- **[exp-04-mag-bgc-recovery](https://github.com/refscaff-bench/exp-04-mag-bgc-recovery)**: 310 CAMI2 Hard Mode trios, GSA ceiling decomposition, and 17-MAG anti-leakage BGC recovery.
:::

::::

## Quick links

- <a href="/#experiments">Interactive Experiment Dashboards</a>
- [Pipeline Architecture](../user_guide/pipeline.md)
- [Metrics & API Reference](../api/metrics.md)
