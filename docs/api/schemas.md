# Data Schemas

Each experiment exports both a machine-readable CSV table and a Plotly-ready JSON manifest under `/data/exp-01.{csv,json}` through `/data/exp-04.{csv,json}`.

## JSON manifest contract

```json
{
  "experiment": "exp-03-tool-parameters",
  "title": "N-gap padding sensitivity and misassembly trade-offs",
  "takeaway": "Concise one-sentence summary of the verified result.",
  "sourceRepo": "https://github.com/refscaff-bench/exp-03-tool-parameters",
  "views": [
    {
      "id": "ngap-padding",
      "label": "N-Gap Padding (N's / 100 kbp)",
      "yAxisTitle": "N's per 100 kbp (QUAST v5.3)",
      "xAxisTitle": "Scaffolder",
      "type": "bar",
      "series": [
        {
          "name": "N's per 100 kbp",
          "color": ["#009E73", "#D55E00"],
          "x": ["Multi-CSAR", "Ragout"],
          "y": [2811, 39844]
        }
      ]
    }
  ]
}
```
