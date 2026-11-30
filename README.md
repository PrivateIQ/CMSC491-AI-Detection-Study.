# CMSC 491 — AI-writing detection notice prototype v5

Run `npm install`, then `npm run dev`. Open the displayed local URL.

Upload CSV, XLSX, XLS or the original detectorData.json using facilitator setup. No research data is bundled. The first spreadsheet worksheet must have headers in row one: `id`, `text`, `zeroGPTScore`, `saplingScore`. Optional: `type`, `writerGroup`, `trueOrigin`, `zeroGPTFlagged`, `saplingFlagged`. Common aliases are accepted. Download the example CSV template from the app. Select fraction (0–1, original dataset) or percentage (0–100) for unformatted spreadsheet scores. Explicit percent strings and Excel percent-formatted cells are handled automatically. Original nested JSON scores remain fractions. Missing flag labels are shown as not provided, not inferred. Duplicate IDs or invalid records reject the entire upload. Files are read locally and kept in memory until page reload; no server upload or persistence.

Facilitator selects a sample, detector and condition. Existing score-only, explanation and simulated appeal views are preserved. Appeals are not stored or sent. Use supervised sessions: facilitator controls are not access-controlled. Study consent, condition assignment, survey collection and deployment are separate. Use approved de-identified data only. Scores are not proof of AI use.

For an existing checkout, overlay the ZIP files without deleting `.git`; remove the obsolete `src/detectorData.json` if present. If sensitive data was previously committed, removing the file does not remove it from Git history.

## Original detector testing workbook

Upload the original Excel workbook directly. The importer joins the Samples and Results worksheets by ID, ignores README and Summary, preserves recorded flags and uses the original fractional score scale. No spreadsheet edits are necessary.

The dataset preview renders every imported sample in a vertically scrollable table with sticky column headings.

The Preview score display dropdown switches all preview rows between fractions and percentages immediately without reimporting or changing recorded values. Participant notices continue to use percentages consistently across conditions.
