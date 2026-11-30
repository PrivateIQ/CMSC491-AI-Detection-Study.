# CMSC 491 — AI-writing detection notice prototype

## Run locally

```bash
npm install
npm run dev
```

## Dataset integration

`src/detectorData.json` contains all 60 samples and their recorded ZeroGPT and Sapling results, extracted from `CSMC 491 Project Detector_Testing_Results (1).xlsx` (testing date: 2026-10-30). Scores in the workbook are fractions from 0 to 1 and are multiplied by 100 for display. The workbook’s `flagged` labels are preserved as recorded; the interface does not recompute them.

Facilitator selects sample, detector, and one of three study conditions. The participant screen shows the same score and sample across all conditions, but adds explanation or appeal affordances based on the condition. True origin, writer group, and sample type are facilitator-only metadata.

The interface does not call live detector APIs, store survey responses, or save simulated appeals. Study consent, condition assignment, participant recruitment, and survey collection must be handled separately. Do not treat detector scores as calibrated probabilities or proof of AI use.
