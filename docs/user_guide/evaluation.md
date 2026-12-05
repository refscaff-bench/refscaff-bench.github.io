# Evaluation Stack

RefScaff-Bench evaluates every scaffolded assembly at two complementary resolutions: whole-genome structural accuracy and Biosynthetic Gene Cluster (BGC) integrity.

## Structural assembly audit (`QUAST v5.3`)

- **NGA50**: Aligned N50 computed after breaking scaffolds at true misassembly breakpoints against the finished reference genome.
- **auNGA_norm**: Normalized area under the aligned NGAx curve, capturing contiguity across the full assembly length distribution without relying on a single 50% threshold.
- **Misassemblies**: Count of relocations, translocations, and inversions relative to the ground-truth chromosome.
- **N's per 100 kbp**: Artificial gap-padding density introduced between ordered contigs (e.g., `2,811` in Multi-CSAR vs. `39,844` in Ragout).

## Biosynthetic Gene Cluster audit (`BGC-QUAST v1.1.0`)

BGC-QUAST v1.1.0 evaluates secondary metabolite cluster recovery across three independent BGC predictors:

- **antiSMASH v8.0.4** (rule-based cluster detection)
- **GECCO** (conditional random field domain-based BGC prediction)
- **DeepBGC** (deep-learning Pfam sequence model)

Each ground-truth BGC is classified into `F_single` (recovered intact on a single contig/scaffold), `F_multi` (split across multiple sequences), `Partial`, or `Missed`, and aggregated against the Gold Standard Assembly (GSA) via the **Ceiling Closure Fraction (CCF)**.
