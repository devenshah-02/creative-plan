# Creative Platform: a working plan

An interactive deck for the Director of Product (Creative Platform) interview at Affinity.
It explains, in plain language, an AI creative platform: a brand sends a brief, five agents
(Creative, Checker, Scoring, Placement, Insights) and two human checks (studio and brand) turn
it into ready-to-run ads across Affinity’s apps and other platforms, and results feed the next brief.

The brand (Bombay Bun Co.) is fictional. All figures are illustrative. The architecture,
integrations and roadmap are a proposal, not a description of what Affinity runs today.

## Two views

- **The story** (15 slides + 5 backups): problem, north star, platform, architecture, each agent,
  line items, DCO, insights, plan.
- **Product walkthrough** (9 screens): how the product looks and works, following one campaign
  from booking to results. Screens 3 (Checks), 7 (Trafficking) and 8 (Delivery) go deepest.

Switch views with the toggle at the top, the “See the product” button on the intro, or the W key.

## Presenting (about 12 minutes)

Intro → North star → Platform → Architecture → Checker → Line items → Insights → Plan.
Everything else is one click away for questions.

| Key | Action |
| --- | --- |
| → / PageDown | Next slide |
| ← / PageUp | Previous slide |
| N | Speaker notes |
| B | Backup slides and back |
| W | Story ↔ product walkthrough |
| R | Replay the current slide |
| F | Full screen |

Every slide has its own link, e.g. `/#architecture`, `/#checker`, `/#w-traffic`.
Desktop shows a fixed 1440×900 canvas scaled to fit; phones get a scrolling layout.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

Push to GitHub, then in Vercel choose **Add New → Project**, import the repo and deploy.
Vercel detects Vite (build `npm run build`, output `dist`).

## Working on it

Read `CLAUDE.md` first: story, file map, copy rules, design rules, numbers to keep consistent,
and bugs already fixed.
