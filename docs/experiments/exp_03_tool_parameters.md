# Experiment 03: Algorithmic Hyperparameters & N-Gap Sensitivity

- **Interactive Page:** <a href="/projects/exp-03">Open /projects/exp-03</a>
- **GitHub Repository:** [refscaff-bench/exp-03-tool-parameters](https://github.com/refscaff-bench/exp-03-tool-parameters)

## Objective

Evaluate internal scaffolder hyperparameters, synteny block scales, and artificial N-gap padding behavior.

## Verified empirical findings

| Scaffolder | N's per 100 kbp (QUAST v5.3) | Relative misassembly burden | Observed failure mode |
| :--- | :--- | :--- | :--- |
| **Multi-CSAR** | `2,811` | `24%` (`-76%` vs. MeDuSa) | Minimal gap inflation |
| **Ragout** | `39,844` | — | Heavy N-gap inflation and sequence drop |
| **MeDuSa** | — | `100%` (baseline) | Higher misassembly rate than Multi-CSAR |
