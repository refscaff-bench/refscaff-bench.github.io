# Experiments

Each experiment isolates one variable in reference-guided genome scaffolding and links to its standalone GitHub repository and interactive dashboard.

::::{grid} 1 1 2 2
:gutter: 3

:::{grid-item-card} Experiment 01: Reference Panel Size
:link: exp_01_reference_count
:link-type: doc

`REF_05` to `REF_20` across 10 bacterial genera from 3,527 NCBI GenBank pairs.
:::

:::{grid-item-card} Experiment 02: Phylogenetic Distance
:link: exp_02_phylogenetic_distance
:link-type: doc

Strain vs. species guide panels calibrated with `pyANI-plus` (`96.29%`–`98.78%` ANIm).
:::

:::{grid-item-card} Experiment 03: Tool Parameters & N-Gaps
:link: exp_03_tool_parameters
:link-type: doc

Ragout `39,844` vs. Multi-CSAR `2,811` N's/100 kbp and `-76%` misassemblies vs. MeDuSa.
:::

:::{grid-item-card} Experiment 04: CAMI2 MAGs & BGC Recovery
:link: exp_04_mag_bgc_recovery
:link-type: doc

310 Hard Mode trios, GSA ceiling, `+40.7%` antiSMASH, `+81.3%` GECCO, `32.35%` CCF.
:::

::::

```{toctree}
:maxdepth: 2
:hidden:

exp_01_reference_count
exp_02_phylogenetic_distance
exp_03_tool_parameters
exp_04_mag_bgc_recovery
```
