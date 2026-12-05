# Experiment 02: Evolutionary Divergence & Reference Bias

- **Interactive Page:** <a href="/projects/exp-02">Open /projects/exp-02</a>
- **GitHub Repository:** [refscaff-bench/exp-02-phylogenetic-distance](https://github.com/refscaff-bench/exp-02-phylogenetic-distance)

## Objective

Quantify reference bias when switching from strain-level to species-level guide panels using explicit average nucleotide identity calibration.

## Calibration & design

- **ANI calibration tool:** `pyANI-plus` (ANIm)
- **Calibrated ANIm range:** `96.29%` to `98.78%` (2.49 percentage point span above the `95.00%` species boundary)
- **Evaluated scaffolders:** MeDuSa, Multi-CSAR, and Ragout
- **Metrics:** QUAST v5.3 misassembly divergence and aligned contiguity curves
