# CMSC 491 — AI Detection Study (V7)

This project shows how students experience different AI-writing notices using recorded detector results, not a live detector. The prototype was developed to study how explanations and a guided appeal process affect students' responses to AI detection results.

## Requirements

- Node.js 22 or compatible Node.js 20+
- npm
- React 18.3
- Vite 5.4
- SheetJS 0.20.3
- A modern web browser

The required dependencies are listed in `package.json` and `package-lock.json`.

## Run locally

Run the following commands in the project directory:

`npm ci`

`npm run dev`

Open the URL printed in the terminal to access the prototype.

## Participant study

The main page automatically loads sample S04 and its recorded Sapling score of 99.31%.

Each new tab session randomly assigns participants to one of three conditions. Refreshing the page normally keeps the assigned condition.

- Condition 1: Score only.
- Condition 2: Score and explanation.
- Condition 3: Score, explanation, and a simulated appeal process.

The random assignment does not guarantee equal group sizes or prevent repeat participation.

After reviewing the notice, participants can access the Google Forms survey. No names, emails, or appeal text are saved by the prototype.

## Researcher mode

Open `/researcher.html` on the same site.

Researchers can upload Excel, CSV, or JSON files, select a writing sample and detector, view the dataset, and test the three different conditions.

The original workbook's Samples and Results sheets are joined by ID. Uploaded data stays in browser memory.

## Sample data

The prototype includes sample S04 and its recorded AI detection score. A dataset template is also included for testing researcher mode.

The full original workbook and private participant responses are not included in the prototype repository.

## External services

We used Sapling and ZeroGPT to collect AI detection results during our research. The prototype uses previously recorded scores and does not connect directly to either detector.

Google Forms was used to collect participant survey responses.

The survey configuration is located in `public/survey-config.json`. The current survey link is configured, and participants are instructed to enter their assigned condition number manually.

A prefilled survey link can also be configured using the `formUrl`, `conditionEntry`, and `conditionValues` settings.

## Environment variables

No environment variables, API keys, passwords, or access tokens are required to run the current prototype locally.

## Build and deployment

Run the following commands to build and preview the production version:

`npm run build`

`npm run preview`

The application can be deployed using Netlify or Vercel. The build command is `npm run build`, and the output directory is `dist`.

## Privacy

The prototype uses a simulated academic misconduct scenario. Participants are not required to upload their own academic work.

The appeal process is simulated and does not submit an actual academic appeal.

Researcher mode is not password protected and should not be shared with study participants. Hosting providers may retain normal access logs.

Private participant information, survey responses, passwords, API keys, and access tokens should not be included in the submitted code base.