# Experiment 04: CAMI2 MAGs & Biosynthetic Gene Cluster Recovery

- **Interactive Page:** <a href="/projects/exp-04">Open /projects/exp-04</a>
- **GitHub Repository:** [refscaff-bench/exp-04-mag-bgc-recovery](https://github.com/refscaff-bench/exp-04-mag-bgc-recovery)

## Objective

Test whether reference-guided scaffolding recovers fragmented Biosynthetic Gene Clusters (BGCs) in CAMI2 metagenome-assembled genomes (MAGs) without leaking guide sequence.

## Cohort decomposition

- **Hard Mode cohorts:** 310 CAMI2 Hard Mode trios across Marine and Plant-Associated communities
- **Ceiling decomposition:** Gold Standard Assembly (GSA) upper bound evaluated across 108 staged trios
- **Anti-leakage benchmark:** 17 MAGs with input genome fraction $\ge 80\%$

## Verified recovery outcomes (`BGC-QUAST v1.1.0`)

- **Intact antiSMASH v8.0.4 BGCs:** `+40.7%` with Multi-CSAR
- **Intact GECCO BGCs:** `+81.3%` with Multi-CSAR
- **Ceiling Closure Fraction (CCF):** `32.35%` of the GSA ceiling closed by Multi-CSAR
- **Additional predictor:** `DeepBGC` tracked across `F_single`, `F_multi`, `Partial`, and `Missed`
