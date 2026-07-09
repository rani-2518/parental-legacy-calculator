# Parental Legacy & Life Factors Calculator

A React (Vite) web app that takes a **Date of Birth** and generates seven "life factor"
values, each split between **Mother** and **Father**, per the assessment brief.

## Live logic summary

- **Odd day of birth (1, 3, 5 ... 31)** → Mother's share of every factor is higher.
- **Even day of birth (2, 4, 6 ... 30)** → Father's share of every factor is higher.
- For every factor: `Mother + Father = Total`.
- Across all seven factors: `Sum(Mother) + Sum(Father) = Grand Total = 100` (exactly).
- The same date of birth always produces the same result (deterministic, seeded from the
  date — not random on every click).
- Each factor's `Total` is generated inside the exact min/max range given in the brief,
  then all seven totals are scaled so they sum to 100.

This is implemented in `src/utils/calculator.js` (calculation engine) and
`src/utils/factors.js` (the 7 factor definitions + ranges from the brief).

## Features implemented

### Must-have requirements
- ✅ Date picker (native HTML date input) for Date of Birth
- ✅ Validation: rejects invalid/non-existent dates and future dates
- ✅ Auto-calculation the moment a date is picked (no submit button needed)
- ✅ Mother / Father / Total shown for every one of the 7 factors
- ✅ Mother Total, Father Total, Grand Total (= 100) displayed
- ✅ Clear "which parent has the higher legacy" banner
- ✅ Chart (Recharts grouped bar chart) comparing Mother vs Father per factor
- ✅ Fully responsive layout (desktop down to mobile)

### Bonus features implemented
- ✅ Export results as **PDF** (jsPDF)
- ✅ Export results as **CSV**
- ✅ Dark / light mode toggle (persisted in localStorage)
- ✅ Save results to **localStorage**, with a history panel to reload/delete past results

> User Authentication (JWT) was intentionally **not** implemented — the brief marks the
> backend/database as optional and this app is fully localStorage-based per the FAQ
> ("No, you can use React with localStorage" / "No, localStorage is sufficient"). Adding
> real JWT auth would require a backend + database, which the brief explicitly says is
> optional, so effort went into polishing the required features and the other bonuses
> instead.

## Tech stack

- **Frontend:** React 18 (functional components + hooks: `useState`, `useEffect`)
- **Charts:** Recharts
- **PDF export:** jsPDF
- **Styling:** hand-written CSS with CSS variables (light/dark theme tokens) — no backend,
  no database, exactly as the brief allows.

## Project structure

```
src/
  components/
    DOBInput.jsx        # Date of birth picker + validation display
    SummaryCards.jsx     # Mother/Father/Grand total cards + dominant-parent banner
    FactorLedger.jsx     # Per-factor Mother/Father/Total stacked-bar ledger
    LegacyChart.jsx       # Recharts bar chart, Mother vs Father per factor
    ExportButtons.jsx    # Save / Export CSV / Export PDF buttons
    ThemeToggle.jsx       # Dark/light mode toggle
    HistoryPanel.jsx      # Saved results (localStorage) list
  utils/
    factors.js           # The 7 life factors + their min/max ranges from the brief
    calculator.js         # DOB validation + deterministic calculation engine
    export.js             # CSV and PDF export helpers
  App.jsx
  main.jsx
  index.css
```

## Setup & run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

The production build outputs to `dist/`.

### Deploying

The app is a static site (no backend required). It can be deployed as-is to Netlify,
Vercel, GitHub Pages, or any static host:

```bash
npm run build
# then upload/deploy the generated dist/ folder
```

## Notes on the calculation engine

1. A deterministic pseudo-random generator (`mulberry32`) is seeded from the exact
   day/month/year of birth, so results are reproducible for a given date rather than
   changing on every calculation.
2. A raw value is generated for each factor inside its brief-specified `[min, max]`
   range.
3. All seven raw values are scaled proportionally so their sum is exactly `100`
   (the Grand Total requirement).
4. Each factor's scaled total is then split between Mother and Father: the dominant
   parent (Mother on odd birth-days, Father on even birth-days) receives a randomized-but-deterministic
   56%–70% share, guaranteeing `Mother + Father = Total` for every factor and that the
   dominant parent's aggregate is always higher, as required.
5. A final rounding-drift correction ensures the displayed Grand Total is exactly
   `100.000` even after rounding every value to 3 decimal places.
