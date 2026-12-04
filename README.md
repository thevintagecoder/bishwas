# Bishwas · বিশ্বাস ("trust")

> **Prototype — mock data.** This is a static, frontend-only mockup made for Round 1 of **Aethermind 2026** (BRAC University Computer Club). It has no backend, no database, no API calls and no scoring or AI code. Every name, score, transaction and flag is invented and hardcoded in [`src/data/`](src/data/).

**Category:** Fintech & Financial Inclusion · **SDG target:** 8.10 (also 8.3, 1.4, 5.a)

## The idea

> bKash moves the money. Bishwas helps people with no data build a credit record they own, and helps microfinance lenders trust it.

Millions of small shopkeepers, street vendors and rural workers in Bangladesh have no bank history, so lenders cannot "see" them. Bishwas has two parts:

1. **A free borrower app** (Bangla first). People keep a digital *halkhata* (by voice or touch), link proof such as mobile-wallet history and utility bills, and get a **Credit Passport**: a score with plain-Bangla reasons that they own and share by QR, for a limited time, and can withdraw.
2. **A paid lender dashboard** for NGOs and microfinance institutions (MFIs). It shows how far each record can be trusted, cross-checks the khata against mobile money and bills, catches fake records, gives honest but messy applicants a **Second Look**, warns early when a borrower's sales drop, and monitors approval rates for unfair gaps.

Bishwas never holds money or gives loans. The partner lender lends, and the money goes to the borrower's existing mobile wallet.

### Features shown in the mockup

| Area | What you can click through |
|---|---|
| Landing | Pitch, the problem, how it works (Record → Verify → Passport → Share → Loan), six features, the **documents → loan limit** table, SDG 8.10 (also 3.8, 12.2), **Demo tour** |
| Onboarding | Language, phone + NID (fake), Normal vs Shariah-compliant financing, "helped by an agent" toggle |
| Home | Rahima's Credit Passport (712 / 900, Good), today's khata, circle status, a tip |
| Khata | Ledger with trust badges (High / Medium / Low), voice entry demo, SMS-confirmed baki, Bangla/English numerals |
| Proof of Reliability | **Documents set the maximum; on-time repayment moves you up to it.** Five document tiers: utility bills (required, landlord copies accepted), medical costs (required, sizes the safe instalment), daily expenses (self-declared, up to ৳5,000), mobile-wallet history (if available, up to ৳10,000), other documents (optional, up to ৳20,000). ৳50,000 needs all five plus on-time repayment; the lender makes the final call. Limits are pilot settings |
| Credit Passport | Score gauge, reasons, trust breakdown, how to improve, share by QR (expires in 7 days, can be withdrawn) |
| Shathi Circle | 5 members on a stitched ring, 2-2-1 loan turns, on-time streak, Circle Fund, a private support card |
| Loans | Two fictional lenders; normal (amount, fee, total) or Shariah (Murabaha) offers; loan ladder ৳3,000 → ৳5,000 → ৳10,000 → ৳20,000 → ৳50,000 (each step needs on-time repayment, plus the documents for that limit); the ৳10,000 Murabaha is marked as a circle-backed exception within her document maximum |
| Second Look | Flagged state, add proof, "Sent for human review at the lender" |
| Lender: Applicants | Table + detail for Rahima (712, clean), Karim (430, fake-records flag), Jamal (Second Look → human review), each with a documents & loan-limit checklist; Approve / Review / Decline |
| Lender: Abdul Malek (Assisted mode) | A 63-year-old grocer with no smartphone or mobile wallet, onboarded by a field officer. Assisted mode builds his proof from supplier and customer SMS replies on a basic phone, cash-paid bills, a field visit, his paper khata and neighbours' vouches. He starts on a smaller ৳3,000 step (score 561, Fair) and is paid in cash through the partner MFI: never rejected for lack of data |
| Lender: Circles, Early warnings, Fairness | Circle health incl. a suspicious circle, sales-drop warnings with actions, approval-rate charts by gender and district |

### Design

Calm blue and white with a Bangladeshi identity. The visual language is the **trust thread**, based on *nakshi kantha* running-stitch embroidery: stitched card borders, a passport booklet whose score thread stitches itself round the gauge, a circle ring that gains one stitch per on-time week, a ledger page with a stitched margin, and river-wave section breaks. Only ten colour tokens are allowed (see [`src/index.css`](src/index.css)); status colours are used only for trust badges and flags. Animations are slow and run once, and are switched off for `prefers-reduced-motion`.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the built site
```

Routes use a hash router (`/#/app/home`, `/#/lender/applicants`), so the same build works on any static host.

### Demo tour (for the 3-minute video)

Open the landing page and click **Start the 3-minute demo tour**. A bar at the bottom steps through: Rahima logs a voice sale → her Passport → sharing by QR → lender dashboard → Rahima (approve) → Karim (fake records flagged) → Jamal (passes Second Look, in human review) → Circle support card → Shariah Murabaha offer.

## Deploy

**GitHub Pages:** the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys on every push to `main`. In the repo, set *Settings → Pages → Source* to **GitHub Actions**. Vite uses `base: './'`, so the site works under `https://<user>.github.io/<repo>/`.

**Vercel:** import the repo; [`vercel.json`](vercel.json) sets `npm run build` and the `dist` output. No other settings are needed.

## Project structure

```
src/
  data/         all hardcoded mock data (borrower, khata, documents, circle, loans, applicants, lender, tour)
  i18n/         Bangla/English strings and the language context
  components/   stitch card, passport, score gauge, circle ring, illustrations, badges, modal, tour bar
  layouts/      PhoneFrame (borrower app) and LenderLayout (dashboard)
  pages/        Landing, app/*, lender/*
  state/        UI-only demo state (finance mode, which decision button was pressed)
```

## AI and tools used

- **Claude Code (Anthropic)** helped build this frontend: project setup, components, page layouts, mock data and this README. The team set the product idea, the design direction, and the screens and content to include, and reviewed the output.
- No AI, machine-learning or scoring code runs in the app. All scores and flags are typed-in mock values.

Libraries (all open source):

| Library | Purpose | License |
|---|---|---|
| [React](https://react.dev) 18 + React DOM | UI | MIT |
| [React Router](https://reactrouter.com) 6 (`HashRouter`) | Routing | MIT |
| [Vite](https://vite.dev) + `@vitejs/plugin-react` | Dev server and build | MIT |
| [TypeScript](https://www.typescriptlang.org) | Types | Apache-2.0 |
| [Tailwind CSS](https://tailwindcss.com) 4 + `@tailwindcss/vite` | Styling | MIT |
| [lucide-react](https://lucide.dev) | Icons | ISC |
| [Fontsource](https://fontsource.org): Inter, Noto Sans Bengali, Noto Serif Bengali, Fraunces | Self-hosted fonts | SIL OFL 1.1 |
| `@types/react`, `@types/react-dom` | Type definitions | MIT |

The mock QR code is a static, non-scannable SVG committed in `src/assets/`. Illustrations are hand-drawn inline SVG. No real logos or brand styling of any bank, mobile-money provider or utility are used; they are mentioned by plain text name only. All lender names are fictional.

## License

[MIT](LICENSE)
