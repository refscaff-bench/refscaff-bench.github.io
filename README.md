# refscaff-bench.github.io

Unified research portal, interactive experiment dashboards, and PyData Sphinx documentation for **RefScaff-Bench** (*Benchmarking of Reference-Based Genome Assembly Scaffolders*, Sina Berk Golech, Center for Bioinformatics, Saarland University, 2026).

## Portal structure

- `/` — Astro + Tailwind CSS v4 landing page (`site/src/pages/index.astro`)
- `/projects/exp-01` .. `/projects/exp-04` — Interactive Plotly experiment pages backed by `site/public/data/exp-01..04.{json,csv}`
- `/docs/` — Sphinx + `pydata-sphinx-theme` + `myst-nb` + `sphinx-design` documentation (`docs/`)
- `.github/workflows/deploy-pages.yml` — Combined Astro + Sphinx GitHub Pages deployment

## Local build

Build Astro first into `dist/`, then Sphinx into `dist/docs/`:

```bash
rm -rf dist
ASTRO_TELEMETRY_DISABLED=1 npm --prefix site run build
/usr/local/Caskroom/miniconda/base/envs/thesis-web/bin/sphinx-build -W --keep-going -b html docs dist/docs
touch dist/.nojekyll
```
