# Case study: designing LabCounts from an evening sky

LabCounts is a private household budget. I started from an open-source budget starter (it provides the core budget logic, sign-in and database layer) and gave it its own identity, then built new features on top. This page explains the design decisions.

![The pink moon palette](images/palette.svg)

## The reference

The look comes from one photo of a full moon rising in an evening sky: pink fading to peach near the moon, then plum, deep purple and finally near-black at the bottom of the frame.

I wanted the app to feel like that sky: calm and warm, not like a spreadsheet. Two colors from the photo lead: **pink `#DF7694`** and **peach `#F1CAA7`**. The darker purples appear only at the edges, the way they sit at the bottom of the photo.

## From photo to interface

| In the photo | In LabCounts |
|---|---|
| The sky fading from peach to night | The sidebar: a vertical gradient from peach at the top, through pink and plum, into night at the bottom |
| The full moon | A glowing peach moon rising in the corner of the "Cash right now" card, animated on load |
| Pink haze around the moon | Primary buttons and the main accents in pink |
| The dark sky after sunset | Night mode, where the moon glows brighter |

## Decisions

**Contrast before decoration.** White text on `#DF7694` is hard to read (about 3:1), so pink buttons carry near-black text instead. Links and the selected states use a deeper rose (`#93365f`), because the pink itself is too faint as text on light backgrounds.

**The moon as a recurring symbol.** It became the logo (a moon over a small bar chart, for "counts"), the progress indicator for savings goals (a moon that fills with light as you save, and is full when you reach the goal), and the illustration in empty states.

**Reminders without noise.** Bills that are overdue or due within three days appear in one "Heads up" strip on Home, with a badge on the Home tab. Nothing pops up.

**Night mode that matches the photo.** It isn't an inverted day theme. It's the bottom of the photo: deep purple to night, with the peach moon as the brightest thing on screen.

**Motion that respects people.** The moon rises, cards fade in and the balance counts up once. All of it switches off when the device asks for reduced motion.

## Features I added

- **Categories** for money in and out, with colored chips.
- **Insights page:** a spending donut by category, money in and out for the last 6 months, cash over time, biggest expenses and a month-to-month comparison.
- **Monthly summary** that prints cleanly, and **CSV export** that opens in Excel or Google Sheets (with protection against spreadsheet formula injection).
- **Savings goals** with the filling-moon progress.
- **Bill reminders** on Home.
- **Night mode**, a **logo and favicon**, and **install as an app** on phones.
- **A public demo** with realistic sample data that stays in your browser tab. It needs no sign-in and never touches the real database.

## Screenshots

| Day | Night |
|---|---|
| ![Home, day](images/screenshots/home-day.png) | ![Home, night](images/screenshots/home-night.png) |
| ![Insights, day](images/screenshots/insights-day.png) | ![Insights, night](images/screenshots/insights-night.png) |

| Phone, day | Phone, night |
|---|---|
| ![Phone, day](images/screenshots/phone-day.png) | ![Phone, night](images/screenshots/phone-night.png) |
