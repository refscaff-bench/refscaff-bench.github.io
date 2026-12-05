# Pipeline Architecture

All four RefScaff-Bench experiments share a containerized Snakemake workflow hosted in [core-framework](https://github.com/refscaff-bench/core-framework).

## Execution stages

1. **Cohort curation**:
   - **Isolates (Experiments 01–03)**: Curates 3,527 multi-version NCBI GenBank assembly pairs across 10 bacterial genera and calibrates evolutionary distance with `pyANI-plus` ANIm (`96.29%`–`98.78%`).
   - **MAGs (Experiment 04)**: Processes 310 CAMI2 Hard Mode trios across Marine and Plant-Associated cohorts, applies Gold Standard Assembly (GSA) ceiling decomposition on 108 staged trios, and isolates 17 MAGs with input genome fraction $\ge 80\%$ for the anti-leakage benchmark.
2. **Reference-guided scaffolding**: Executes **MeDuSa**, **Multi-CSAR**, and **Ragout** in pinned Docker containers with standardized input contig FASTA files and multi-reference guide panels.
3. **Structural and BGC evaluation**: Runs `QUAST v5.3` for assembly contiguity/error metrics and `BGC-QUAST v1.1.0` paired with `antiSMASH v8.0.4`, `GECCO`, and `DeepBGC` for secondary metabolite cluster recovery.

## Design principles

- **No silent reference leakage**: Experiment 04 enforces strict anti-leakage filtering (`GF >= 80%`) and compares scaffolded MAGs against the GSA ceiling rather than raw guide sequence.
- **Deterministic schemas**: Every experiment exports normalized `.csv` and `.json` summary tables consumed directly by the web portal's interactive charts.
