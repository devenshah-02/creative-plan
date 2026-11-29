# Creative Platform — a working plan

An interactive, presenter-friendly walkthrough of an AI creative platform: four agents
(creative, compliance, placement, insights), two human checkpoints (studio and brand),
and one ad ID from brief to learning.

Built with React 18, Vite and Framer Motion. Ads are drawn as SVG, so they stay sharp
at any size. Fictional brand (Bombay Bun Co., a Mumbai burger chain); figures are illustrative.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.

## Presenting

| Key | Action |
| --- | --- |
| → / Space / PageDown | Next slide |
| ← / PageUp | Previous slide |
| N | Speaker notes |
| B | Jump to the backup slides (first 90 days, cost, self-serve) and back |
| R | Replay the current slide’s animation |
| F | Full screen |
| Home / End | First / last slide |

Each slide has its own link (for example `/#check`), so you can jump straight to it.

## Editing

- Slide content and speaker notes: `src/slides/index.jsx` (the `SLIDES` list at the bottom).
- The ad creative in all four sizes: `src/components/Ad.jsx`.
- Colours, glass panels and type: `src/styles.css`.
