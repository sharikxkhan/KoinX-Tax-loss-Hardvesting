# KoinX – Tax Loss Harvesting Tool

A responsive React application for simulating tax loss harvesting on a crypto portfolio. Built as part of the **KoinX Frontend Intern Assignment**.

---

## Live Demo

> Deploy to Vercel: `vercel --prod` or connect your GitHub repo at [vercel.com](https://vercel.com)

---

## Screenshots

| Pre-Harvesting | After Selecting Holdings |
|---|---|
| Shows base capital gains (STCG + LTCG) | Real-time updated savings calculation |

---

## Features

- **Capital Gains Cards** — Side-by-side pre/post harvesting view with net STCG, net LTCG, and realised gains
- **Holdings Table** — Fetched from mock API, sortable by harvest priority (losses first, then by gain magnitude)
- **Real-Time Updates** — Selecting a holding immediately updates the "After Harvesting" card
- **Select All / Deselect All** — Header checkbox with indeterminate state support
- **Amount to Sell** — Populated with `totalHoldings` on row selection
- **View All** toggle — Shows 8 rows by default, expandable to all
- **Savings Indicator** — Green pill shows tax saved when losses are harvested
- **Mobile Responsive** — Horizontally scrollable table on small screens
- **Loader & Error States** — Spinner during API fetch; error message on failure
- **Fallback Logos** — Coin initials shown when image fails to load

---

## Business Logic

```
Net Short-Term Gains  = stcg.profits - stcg.losses
Net Long-Term Gains   = ltcg.profits - ltcg.losses
Realised Capital Gains = Net STCG + Net LTCG
```

When a holding is selected for harvesting:
- Positive `stcg.gain` → added to `stcg.profits`
- Negative `stcg.gain` → absolute value added to `stcg.losses`
- Same logic for `ltcg.gain`

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/koinx-tax-loss-harvesting.git
cd koinx-tax-loss-harvesting

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── GainsCard.jsx        # Capital gains display card
│   ├── GainsCard.module.css
│   ├── HoldingsTable.jsx    # Interactive holdings table
│   └── HoldingsTable.module.css
├── data/
│   └── mockApi.js           # Mock Holdings + Capital Gains APIs
├── utils/
│   └── format.js            # Number formatting + gain computation
├── App.jsx                  # Root component + state management
├── index.css                # Global styles + CSS variables
└── main.jsx                 # React entry point
```

---

## Tech Stack

- **React 18** with hooks (`useState`, `useEffect`, `useMemo`, `useCallback`)
- **Vite** — fast dev server and bundler
- **CSS Modules** — scoped component styles
- **Mock API** — Promise-based with simulated network delay
- **Google Fonts** — DM Sans + Syne

---

## Assumptions

1. The "Amount to Sell" column is populated with `totalHoldings` (full position) when a row is selected, as per the spec.
2. Holdings are sorted so losses appear first (best candidates for harvesting), followed by largest gains.
3. The base Capital Gains data (`stcg: {profits:100, losses:500}, ltcg: {profits:1200, losses:100}`) is treated as the pre-existing realised P&L before any harvesting.
4. When a holding has `stcg.gain = 0` and `ltcg.gain = 0`, it still appears in the table but doesn't affect the after-harvesting calculation.
5. The Figma design uses a dark theme; this implementation matches that aesthetic.

---

## Bonus Features Implemented

- [x] Mobile responsiveness (horizontal scroll on table, stacked cards)
- [x] Clean, reusable components (GainsCard, HoldingsTable, AssetLogo)
- [x] Loader/Error states for API calls
- [x] "View All" functionality in the holdings table
- [x] Visual feedback for selections (row highlight + checkbox)
- [x] Indeterminate header checkbox state

---

## Submission

Form: [https://forms.gle/kx1EQWT2yh3NKQcK7](https://forms.gle/kx1EQWT2yh3NKQcK7)
