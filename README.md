# CMSC 491 - AI Detection Study

## About the project

This project looks at how students react to AI-writing detection results and whether giving students an explanation or a chance to appeal makes the process feel more fair.

The website uses results collected from ZeroGPT and Sapling rather than running its own AI detector.

## How to run the website

Make sure Node.js is installed. Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

Open the localhost link shown in the terminal.

## How to use the prototype

1. Upload the detector testing Excel file.
2. Scroll through the dataset to view the writing samples and scores.
3. Choose whether to display the scores as fractions or percentages in the preview.
4. Select a writing sample and either ZeroGPT or Sapling.
5. Open one of the three study conditions.

The original detector testing workbook can be uploaded without making any changes to it. The website also supports CSV, XLS, XLSX and JSON files. A CSV template is available on the website for new datasets.

For a new flat spreadsheet, use the column names `id`, `text`, `zeroGPTScore` and `saplingScore`. Select the correct input score scale before uploading. Missing flag labels are not guessed. The original workbook uses its recorded fractional scores and flags automatically.

## Study conditions

- **Score only:** The student sees the detector score and writing sample.
- **Score and explanation:** The student also sees an explanation of the score and the limitations of AI detectors.
- **Score and appeal:** The student gets instructions on how to challenge the result and can submit a simulated appeal.

## Tools used

- React
- JavaScript
- HTML and CSS
- Vite

## Important notes

This is a research prototype, not an actual academic misconduct system. An AI detection score does not prove that someone used AI.

Uploaded datasets stay in the browser until the page is refreshed. Simulated appeals are not saved or sent to an instructor. Use approved, de-identified datasets only. The facilitator should assign conditions and supervise the session because the setup screen is not access-controlled. Consent and survey responses are handled separately.
