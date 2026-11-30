# CMSC 491 — AI detection study (V7)

This project shows how students experience different AI-writing notices using recorded detector results, not a live detector.

## Run locally

Use Node.js 22 (or compatible Node 20+) and npm. Run `npm install` and `npm run dev`. Open the URL printed in the terminal. The project uses React 18.3, Vite 5.4 and SheetJS 0.20.3.

## Participant study

The main page automatically loads S04 and its recorded Sapling score of 99.31% (0.9931 in the supplied workbook). Confirm the score with the team before recruitment. Each new tab session gets an approximately equal-probability random condition; refreshing normally keeps the assignment. This does not guarantee exactly ten participants per group or prevent repeat participation. Group 1 sees the score, group 2 adds explanation, and group 3 adds the same explanation and a simulated appeal. No names, emails or appeal text are saved. With a prefilled link, only the condition number is passed to the survey. With the current regular link, participants enter the displayed condition number manually. Hosting providers may retain normal access logs; do not promise absolute anonymity.

## Connect Mosi's survey

Ask for the full prefilled Google Forms link. In `public/survey-config.json`, enter the full `https://docs.google.com/forms/.../viewform` URL as `formUrl` and the condition question's `entry.123456789` key as `conditionEntry`. Set `conditionValues` to the exact accepted answers for groups 1–3. The current regular survey link is configured and the button opens it. Until a condition entry ID is supplied, the participant is instructed to enter their assigned number manually. When prefill is configured, confirm that all three values prefill correctly and that the form does not collect emails, names or require sign-in. Obtain any required consent separately using the approved study protocol. Appeals are simulated only, so collect any approved appeal-related outcome in the survey, not here.

## Researcher mode

Open `/researcher.html` on the same site. Upload Excel, CSV or JSON; the original workbook's Samples and Results sheets are joined by ID. Choose a sample and detector, then open a condition for demonstration. Preview all rows and switch score formats. This page is not password protected; do not share its link with participants or upload identifiable data. Uploaded data stays in browser memory.

## Deploy

Run `npm run build` and `npm run preview` to test the production build. In Netlify import the existing GitHub repository, choose `main`, build command `npm run build`, publish directory `dist`. Vercel can use the Vite preset and `dist`. Share only the main page after the survey is connected and tested. Test all three conditions and the survey on a laptop and phone. Do not publish the full source workbook or personal data. The study page bundles only the approved S04 stimulus and score.

When updating the existing Git checkout, copy these files over the old ones while keeping `.git`. Delete any obsolete `src/detectorData.json` from the current tree. Previously committed data remains in Git history.
