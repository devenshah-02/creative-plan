# Creative Platform — a working plan

A clickable, light-theme deck that explains an AI creative platform in plain language:
a brand sends a brief, five agents (Creative, Checker, Scoring, Placement, Insights) and two human
checks (studio and brand) turn it into ready-to-run ads, and results feed the next brief.

Built with React 18, Vite and Framer Motion. Ads are drawn as SVG. The brand
(Bombay Bun Co., a Mumbai burger chain) is fictional and all figures are illustrative.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

Push to GitHub, then in Vercel choose **Add New → Project**, import the repo and deploy.
Vercel detects Vite (build `npm run build`, output `dist`).

## Presenting

| Key | Action |
| --- | --- |
| → / PageDown | Next slide (stops at the last main slide) |
| ← / PageUp | Previous slide |
| N | Speaker notes |
| B | Jump to the backup slides and back |
| W | Switch between the story and the product walkthrough |
| R | Replay the current slide |
| F | Full screen |

Each slide has its own link, for example `/#checker`. The deck is designed at 1440×900
and scales to fit any screen.
