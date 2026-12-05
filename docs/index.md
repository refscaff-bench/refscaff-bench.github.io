# RefScaff-Bench Documentation

**Benchmarking Reference-Based Genome Assembly Scaffolders Across Bacterial Isolates and Metagenome-Assembled Genomes (MAGs)**

RefScaff-Bench is an open, reproducible benchmarking suite developed by Sina Berk Golech and advised by Prof. Dr. Alexey Gurevich at the Center for Bioinformatics, Saarland University (2026). It evaluates graph path-cover (**MeDuSa**), algebraic rearrangement (**Multi-CSAR**), and breakpoint-graph synteny (**Ragout**) scaffolders using **QUAST v5.3** and **BGC-QUAST v1.1.0** (`antiSMASH v8.0.4`, `GECCO`, and `DeepBGC`).

::::{grid} 1 1 2 2
:gutter: 3

:::{grid-item-card} Getting Started
:link: getting_started/index
:link-type: doc

Architecture overview, cohort curation summary, and installation prerequisites for running RefScaff-Bench.

{bdg-primary}`overview.html`
:::

:::{grid-item-card} Pipeline Guide
:link: user_guide/index
:link-type: doc

Snakemake + Docker execution model, scaffolder wrappers, and QUAST / BGC-QUAST evaluation protocols.

{bdg-secondary}`Snakemake + Docker`
:::

:::{grid-item-card} Experiments
:link: experiments/index
:link-type: doc

Detailed protocols and verified outcomes for Experiments 01 through 04 across NCBI isolates and CAMI2 MAGs.

{bdg-info}`exp-01` {bdg-info}`exp-02` {bdg-info}`exp-03` {bdg-info}`exp-04`
:::

:::{grid-item-card} Metrics & API
:link: api/index
:link-type: doc

Formal definitions of `NGA50`, `auNGA_norm`, `F_single`, `F_multi`, `Partial`, `Missed`, and Ceiling Closure Fraction (`CCF`).

{bdg-success}`JSON / CSV Schemas`
:::

::::

```{toctree}
:maxdepth: 2
:hidden:

Getting Started <getting_started/index>
Pipeline Guide <user_guide/index>
Experiments <experiments/index>
Metrics & API <api/index>
```
