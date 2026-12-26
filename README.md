# Automation portfolio

[Engineering portfolio](https://artemoffm8.github.io/automation-portfolio/engineering/) · [Портфолио на русском](https://artemoffm8.github.io/automation-portfolio/engineering/ru.html) · [Résumé (PDF)](engineering/artemoffM8-Resume.pdf) · [Avenue for macOS](https://github.com/artemoffM8/Avenue-Cinematic-Studio) · [NAMI for iOS](https://github.com/artemoffM8/nami)

[View the portfolio in English](https://artemoffm8.github.io/automation-portfolio/?lang=en) · [Открыть на русском](https://artemoffm8.github.io/automation-portfolio/?lang=ru) · [Three sample projects in PDF](Automation-Samples.pdf)

## Two experiments in verification

These self-contained Python examples use fictional data. Each includes an English and Russian viewer, runnable code and tests.

### [Agent Reliability Lab](showcase/agent-lab/)

Change the set of tasks and the winner changes. Remove one verdict and the two fictional agents tie.

[Compare results](https://artemoffm8.github.io/automation-portfolio/showcase/agent-lab/?lang=en) · [На русском](https://artemoffm8.github.io/automation-portfolio/showcase/agent-lab/?lang=ru) · [Read the example](showcase/agent-lab/experiment.py)

[![Agent A leads overall. B leads on the same six tasks.](showcase/agent-lab/results.svg)](showcase/agent-lab/)

### [JARVIS](showcase/jarvis/)

A print shop needs a card count. Decide whether to include waiting orders, then see how a conflicting order ID changes the decision.

[Try the unclear request](https://artemoffm8.github.io/automation-portfolio/showcase/jarvis/?lang=en&case=ambiguous) · [На русском](https://artemoffm8.github.io/automation-portfolio/showcase/jarvis/?lang=ru&case=ambiguous) · [Read the example](showcase/jarvis/experiment.py)

[![Draft, clarify or hold the print order.](showcase/jarvis/results.svg)](showcase/jarvis/)

## Replay Lab · Python and SQLite

A worker saves an appointment and crashes before replying. Replay the same booking 100 times to see how one database constraint changes the outcome. The viewer shows recorded results from real SQLite runs.

[Open the experiment](https://artemoffm8.github.io/automation-portfolio/replay/?lang=en) · [На русском](https://artemoffm8.github.io/automation-portfolio/replay/?lang=ru) · [Run the Python code and tests](replay/)

[![Plain inserts create 100 bookings. A unique event ID leaves one.](replay/comparison.svg)](https://artemoffm8.github.io/automation-portfolio/replay/?lang=en)

## Six browser demos

What happens when a customer submits the same booking twice or an invoice total is off by $5? Try the examples below with fictional records. The simulations run locally in your browser using JavaScript. They have no connection to live business accounts.

| Demo | Try it |
| --- | --- |
| [Excel data cleanup](https://artemoffm8.github.io/automation-portfolio/?lang=en#demo-excel) | Change the second Oak Studio phone number and watch the duplicate become a conflict. [Sample workbook](directory.xlsx) |
| [Telegram booking flow](https://artemoffm8.github.io/automation-portfolio/?lang=en#demo-telegram) | Confirm an appointment request, replay the event and check that only one row appears. |
| [Invoice check](https://artemoffm8.github.io/automation-portfolio/?lang=en#demo-invoice) | Review the $5 discrepancy in a pre-extracted sample invoice. [Sample workbook](invoices.xlsx) |
| [Wildberries ad reports](https://artemoffm8.github.io/automation-portfolio/?lang=en#demo-wb) | Compare two sample exports, download the mismatches and correct the two rows. |
| [Form to CRM](https://artemoffm8.github.io/automation-portfolio/?lang=en#demo-crm) | Validate JSON locally, replay an event or try a malformed email. |
| [Studio assistant](https://artemoffm8.github.io/automation-portfolio/?lang=en#demo-studio) | Ask about pricing and try a refund question to see the handoff. |

## Explore the code

- [Data checks](data.js) handle spreadsheet conflicts, invoice totals and ad report comparisons.
- [Customer workflows](flows.js) handle booking retries, CRM validation and the studio assistant.
- [Navigation and language selection](site.js) support direct links to each demo in English and Russian.

Open [index.html](index.html) locally in a browser after downloading the repository. No build step or API key is required. The site remembers your preferred language locally and clears demo state on close. The [standalone assistant](Studio-Assistant.html) is also available.

## Contact

For an estimate, share the input format, approximate volume and desired output on the platform where we met. For public questions, [open a GitHub issue](https://github.com/artemoffM8/automation-portfolio/issues/new). Keep personal details, files and credentials private.

Manrope is bundled under the [SIL Open Font License](assets/OFL.txt).
