# Benchmark Metrics

## Structural metrics (`QUAST v5.3`)

- **`NGA50`**: Contig/scaffold N50 calculated over alignment blocks after splitting assemblies at misassemblies.
- **`auNGA_norm`**: Area under the NGAx curve normalized to the ground-truth reference length, providing a threshold-free contiguity summary.
- **`Misassemblies`**: Total relocations, translocations, and inversions detected against the finished reference.
- **`N's per 100 kbp`**: Count of ambiguous `N` bases per 100 kbp of scaffolded sequence.

## Biosynthetic Gene Cluster metrics (`BGC-QUAST v1.1.0`)

- **`F_single`**: Fraction of reference BGCs recovered intact on a single scaffold.
- **`F_multi`**: Fraction of reference BGCs split across multiple scaffolds.
- **`Partial` / `Missed`**: Reference BGCs only partially covered or absent from the assembly.
- **Ceiling Closure Fraction (`CCF`)**: Fraction of the gap between the unscaffolded draft MAG and the Gold Standard Assembly (GSA) ceiling closed by a scaffolder:

$$\mathrm{CCF} = \frac{M_{\text{scaffolded}} - M_{\text{draft}}}{M_{\text{GSA}} - M_{\text{draft}}}$$
