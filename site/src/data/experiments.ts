export interface ExperimentRecord {
  id: 'exp-01' | 'exp-02' | 'exp-03' | 'exp-04';
  number: string;
  slug: string;
  shortTitle: string;
  title: string;
  hypothesis: string;
  summary: string;
  headlineMetric: string;
  headlineLabel: string;
  repoName: string;
  repoUrl: string;
  docsUrl: string;
  projectUrl: string;
  dataJsonUrl: string;
  dataCsvUrl: string;
  setupRows: { label: string; value: string }[];
  findings: string[];
}

export const EXPERIMENTS: ExperimentRecord[] = [
  {
    id: 'exp-01',
    number: '01',
    slug: 'exp-01-reference-count',
    shortTitle: 'Reference Panel Size Scaling',
    title: 'Reference Panel Size Scaling (REF_05 to REF_20)',
    hypothesis:
      'Expanding multi-reference guide panels from 5 to 20 genomes shifts contiguity-misassembly trade-offs differently across graph path-cover (MeDuSa), algebraic rearrangement (Multi-CSAR), and breakpoint-synteny (Ragout) algorithms.',
    summary:
      'Evaluates REF_05, REF_10, REF_15, and REF_20 guide panels across 10 bacterial genera curated from 3,527 multi-version NCBI GenBank assembly pairs.',
    headlineMetric: '3,527 pairs',
    headlineLabel: '10 genera · REF_05 to REF_20',
    repoName: 'exp-01-reference-count',
    repoUrl: 'https://github.com/refscaff-bench/exp-01-reference-count',
    docsUrl: '/docs/experiments/exp_01_reference_count.html',
    projectUrl: '/projects/exp-01',
    dataJsonUrl: '/data/exp-01.json',
    dataCsvUrl: '/data/exp-01.csv',
    setupRows: [
      { label: 'Source Curation', value: '3,527 multi-version NCBI GenBank pairs' },
      { label: 'Taxonomic Scope', value: '10 bacterial genera' },
      { label: 'Panel Tiers', value: 'REF_05 (5), REF_10 (10), REF_15 (15), REF_20 (20)' },
      { label: 'Scaffolders', value: 'MeDuSa, Multi-CSAR, Ragout (120 panel-tool cells)' },
      { label: 'Evaluation', value: 'QUAST v5.3 (NGA50, auNGA_norm, misassemblies)' },
    ],
    findings: [
      'Structured four-tier panel design isolates reference count effects from genus-specific genome architecture across 10 bacterial genera.',
      'Pairs multi-version NCBI GenBank assemblies so draft contigs map against independently finished chromosomes.',
      'Provides paired QUAST v5.3 contiguity and structural error baselines for all downstream divergence and hyperparameter studies.',
    ],
  },
  {
    id: 'exp-02',
    number: '02',
    slug: 'exp-02-phylogenetic-distance',
    shortTitle: 'Evolutionary Divergence & Reference Bias',
    title: 'Evolutionary Divergence & Reference Bias (pyANI-plus)',
    hypothesis:
      'Replacing strain-level guide genomes with species-level relatives increases structural reference bias and forces rearrangements from the guide onto the draft assembly.',
    summary:
      'Compares strain versus species guide panels calibrated with pyANI-plus ANIm values spanning 96.29% to 98.78%.',
    headlineMetric: '96.29%–98.78%',
    headlineLabel: 'pyANI-plus ANIm calibration',
    repoName: 'exp-02-phylogenetic-distance',
    repoUrl: 'https://github.com/refscaff-bench/exp-02-phylogenetic-distance',
    docsUrl: '/docs/experiments/exp_02_phylogenetic_distance.html',
    projectUrl: '/projects/exp-02',
    dataJsonUrl: '/data/exp-02.json',
    dataCsvUrl: '/data/exp-02.csv',
    setupRows: [
      { label: 'ANI Calibration', value: 'pyANI-plus ANIm (96.29%–98.78%)' },
      { label: 'Comparison Contrast', value: 'Strain-level vs. species-level guide panels' },
      { label: 'Species Boundary', value: '95.00% ANIm reference threshold' },
      { label: 'Scaffolders', value: 'MeDuSa, Multi-CSAR, Ragout' },
      { label: 'Evaluation', value: 'QUAST v5.3 misassembly and NGA50 divergence curves' },
    ],
    findings: [
      'Quantifies evolutionary distance explicitly with pyANI-plus ANIm across a 2.49 percentage point window above the 95% species boundary.',
      'Separates true contig ordering gains from false synteny joins introduced by divergent reference chromosomes.',
      'Establishes quantitative guide-selection thresholds before applying reference scaffolders to metagenomic bins.',
    ],
  },
  {
    id: 'exp-03',
    number: '03',
    slug: 'exp-03-tool-parameters',
    shortTitle: 'Hyperparameters & N-Gap Sensitivity',
    title: 'Algorithmic Hyperparameters & N-Gap Padding Sensitivity',
    hypothesis:
      'Default gap-estimation and synteny-block parameters inflate artificial N-padding and drop unplaced contigs, masking true sequence recovery.',
    summary:
      'Contrasts Ragout (39,844 N\'s/100 kbp and sequence drop) against Multi-CSAR (2,811 N\'s/100 kbp and 76% fewer misassemblies than MeDuSa).',
    headlineMetric: '2,811 vs 39,844',
    headlineLabel: "N's per 100 kbp · -76% misassemblies",
    repoName: 'exp-03-tool-parameters',
    repoUrl: 'https://github.com/refscaff-bench/exp-03-tool-parameters',
    docsUrl: '/docs/experiments/exp_03_tool_parameters.html',
    projectUrl: '/projects/exp-03',
    dataJsonUrl: '/data/exp-03.json',
    dataCsvUrl: '/data/exp-03.csv',
    setupRows: [
      { label: 'Primary Contrast', value: 'Multi-CSAR vs. Ragout vs. MeDuSa' },
      { label: 'N-Gap Padding', value: "Multi-CSAR 2,811 vs. Ragout 39,844 N's per 100 kbp" },
      { label: 'Misassembly Delta', value: 'Multi-CSAR 76% lower misassemblies than MeDuSa' },
      { label: 'Failure Mode Exposed', value: 'Ragout sequence drop and N-pad inflation' },
      { label: 'Evaluation', value: "QUAST v5.3 (N's/100 kbp, misassemblies, genome fraction)" },
    ],
    findings: [
      "Multi-CSAR emits 2,811 N's per 100 kbp compared with 39,844 N's per 100 kbp in Ragout, a 92.9% (14.2x) reduction in artificial gap padding.",
      'Multi-CSAR achieves 76% lower misassemblies than MeDuSa under matched isolate benchmarking conditions.',
      'Exposes sequence drop behavior in Ragout that can silently shrink recovered genome fraction when synteny blocks fail to merge.',
    ],
  },
  {
    id: 'exp-04',
    number: '04',
    slug: 'exp-04-mag-bgc-recovery',
    shortTitle: 'CAMI2 MAGs & BGC Recovery',
    title: 'CAMI2 MAG Scaffolding & Biosynthetic Gene Cluster Recovery',
    hypothesis:
      'Reference-guided scaffolding recovers fragmented Biosynthetic Gene Clusters (BGCs) in metagenome-assembled genomes without leaking guide sequence when input completeness is high.',
    summary:
      '310 CAMI2 Hard Mode trios, GSA ceiling decomposition, 108 staged trios, and a 17-MAG anti-leakage benchmark (GF >= 80%) lifting intact antiSMASH (+40.7%) and GECCO (+81.3%) BGCs.',
    headlineMetric: '+40.7% / +81.3%',
    headlineLabel: 'antiSMASH / GECCO · 32.35% CCF',
    repoName: 'exp-04-mag-bgc-recovery',
    repoUrl: 'https://github.com/refscaff-bench/exp-04-mag-bgc-recovery',
    docsUrl: '/docs/experiments/exp_04_mag_bgc_recovery.html',
    projectUrl: '/projects/exp-04',
    dataJsonUrl: '/data/exp-04.json',
    dataCsvUrl: '/data/exp-04.csv',
    setupRows: [
      { label: 'Metagenomic Cohorts', value: '310 CAMI2 Hard Mode trios (Marine & Plant-Associated)' },
      { label: 'Ceiling Decomposition', value: 'Gold Standard Assembly (GSA) upper bound · 108 staged trios' },
      { label: 'Anti-Leakage Subset', value: '17 MAGs with input genome fraction >= 80%' },
      { label: 'BGC Evaluation Stack', value: 'BGC-QUAST v1.1.0 + antiSMASH v8.0.4, GECCO, DeepBGC' },
      { label: 'Recovery Metrics', value: 'F_single, F_multi, Partial, Missed, Ceiling Closure Fraction (CCF)' },
    ],
    findings: [
      'On the 17-MAG anti-leakage benchmark (input GF >= 80%), Multi-CSAR lifts intact antiSMASH v8.0.4 BGCs by +40.7% and GECCO BGCs by +81.3%.',
      'Multi-CSAR closes 32.35% of the gap between fragmented draft MAGs and the Gold Standard Assembly ceiling (CCF = 32.35%).',
      'Gold Standard Assembly ceiling decomposition across 310 Hard Mode trios and 108 staged trios separates scaffolding gains from upstream binning limits.',
    ],
  },
];

export const EXPERIMENT_BY_ID: Record<ExperimentRecord['id'], ExperimentRecord> = {
  'exp-01': EXPERIMENTS[0],
  'exp-02': EXPERIMENTS[1],
  'exp-03': EXPERIMENTS[2],
  'exp-04': EXPERIMENTS[3],
};
