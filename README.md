# <img src="images/icon.svg" width="36" height="36" alt=""> LabCounts

A private budget for a household of one or two people: bills, money in and out, savings goals and insights, in a calm "pink moon" design.

**Try the live demo: [labcounts.vercel.app/demo](https://labcounts.vercel.app/demo)**. No sign-in; sample data that stays in your browser tab.

![LabCounts home screen](images/screenshots/home-day.png)

| Insights | Night mode | Phone |
|---|---|---|
| ![Insights page](images/screenshots/insights-day.png) | ![Night mode](images/screenshots/home-night.png) | ![Phone layout](images/screenshots/phone-day.png) |

> This repository is a **portfolio showcase**. The full source code is private. The files in [`code/`](code) are short excerpts for reading; they do not run on their own.

## What it does

- **Home:** cash right now, upcoming bills, a "Heads up" strip for bills due within three days, savings goals, and how much you need to earn per day to cover everything.
- **Expenses:** bills that repeat (monthly, twice a month, yearly…), one-time payments and monthly spending budgets, each with a category.
- **Money in / Money out:** record what you receive and pay, with categories. Partial payments and reversals are handled.
- **Insights:** where the money went by category, money in and out over 6 months, cash over time, biggest expenses, a printable monthly summary and CSV export.
- **Savings goals:** set a target, put money aside and watch a moon fill with light until it's full.
- **Night mode,** and **install as an app** on your phone's home screen.
- **Two accounts:** the owner can change everything; an optional second person can record money in and out only.

## About this project

LabCounts is a portfolio project by **Naegele Quito**. It started from an open-source household-budget starter that provides the core budget logic, sign-in and database layer. I turned it into its own product. The design story is in the [case study](case-study.md).

### What I did

- **Visual identity.** Designed the "pink moon" look from an evening-sky photo: pink `#DF7694` and peach `#F1CAA7` lead, with plum `#A9537F`, deep purple `#412151` and night `#0F050D` only at the edges, the way the colors sit in the sky.
- **Logo and signature details.** A moon-over-bar-chart logo and favicon; a sidebar that fades from peach through pink and purple into night; a balance card with a peach moon that rises when the page opens.
- **Night mode** that recreates the dark part of the photo, following the device setting with a manual switch.
- **Insights page** with hand-built SVG charts (no chart library): spending by category, 6-month money in and out, cash over time, biggest expenses and a month-to-month comparison. It prints as a clean monthly summary. → [`code/charts.js`](code/charts.js)
- **Categories** for every entry and bill, with sensible defaults from the linked bill.
- **Savings goals** validated on the server, with progress shown as a moon that fills up. → [`code/savings-moon.js`](code/savings-moon.js)
- **Bill reminders** on Home, with a badge on the Home tab. → [`code/bill-reminders.js`](code/bill-reminders.js)
- **CSV export** that opens in Excel or Google Sheets, guarded against spreadsheet formula injection. → [`code/csv-export.js`](code/csv-export.js)
- **Public demo** with generated, realistic sample data. It never touches the server's data and resets when the tab closes.
- **Install as an app,** subtle motion (switched off for people who prefer reduced motion) and friendlier empty states. → [`code/night-mode-and-motion.js`](code/night-mode-and-motion.js)
- **Readable contrast.** Pink buttons carry dark text, because white on this pink is hard to read. Links and active states use a deeper rose so they stay legible.
- **Rebrand** to LabCounts everywhere: interface, sign-in page, tagline ("Let's make today count."), database schema, cookies, storage keys and backup file names.
- **Tests** for the new data rules and the demo data.

**Tech:** Node.js on Vercel Functions, PostgreSQL on Supabase, plain JavaScript front end, SVG charts, Argon2id passwords.

**Security, in short:** hashed passwords and session tokens, `HttpOnly` / `Secure` / `SameSite=Strict` cookies, rate-limited sign-in, CSP and HSTS headers, and database tables that only the server can reach.

## Rights

Copyright © 2026 Naegele Quito. All rights reserved. See [NOTICE](NOTICE).
