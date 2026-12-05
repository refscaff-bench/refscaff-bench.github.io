# Experiment 01: Reference Panel Size Scaling

- **Interactive Page:** <a href="/projects/exp-01">Open /projects/exp-01</a>
- **GitHub Repository:** [refscaff-bench/exp-01-reference-count](https://github.com/refscaff-bench/exp-01-reference-count)

## Objective

Measure how scaling multi-reference guide panels (`REF_05`, `REF_10`, `REF_15`, `REF_20`) affects contiguity and structural error rates across MeDuSa, Multi-CSAR, and Ragout.

## Cohort & design

- **Curated source pool:** 3,527 multi-version NCBI GenBank assembly pairs
- **Taxonomic coverage:** 10 bacterial genera
- **Panel tiers:** 5, 10, 15, and 20 guide genomes per genus (120 panel-scaffolder cells)
- **Metrics:** QUAST v5.3 `NGA50`, `auNGA_norm`, and misassemblies
