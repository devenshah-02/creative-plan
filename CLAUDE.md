# CLAUDE.md: Creative Platform interview deck

Read this whole file before changing anything.

## 1. What this is
A clickable slide deck (React 18 + Vite 5 + Framer Motion 11), hosted on Vercel. Deven Shah
presents it in the last 10–15 minutes of an interview with Vijay Mehta, CTO at Affinity Global
Advertising, for Director, Product of Affinity's internal **Creative Platform**. It is also sent
to people who don't work in advertising, so **anyone must be able to follow it without a presenter**.

There are **two tracks**, switched with the large two-way switch in the top bar (`.switch2`), the intro’s “See the product” button, or the W key:
- **The story** (`src/slides/story.jsx`): the 15-slide narrative plus 5 backup slides.
- **Product shell UX (walkthrough):** no left rail. The top bar holds **global navigation** (Campaigns, Library, Reports, Settings). A campaign bar below it shows the campaign name, a **horizontal stepper** of the workflow (`WSTEPS`: Brief, Draft, Check, Edit, Approve, Versions, Traffic, Live, Learn), **% complete**, and **one primary action** per screen at the right end (it moves to the next step). Steps are clickable through the `WalkNav` context provided by App. Don’t add other CTAs that duplicate the primary action; decision buttons inside a screen (Approve, Request changes, alert fixes) are fine. Walkthrough slides use `<Frame compact>` for smaller headers.
- **Product walkthrough** (`src/slides/walkthrough.jsx`): nine product screens inside `AppShell`, in the real order of work. Each eyebrow names the matching story agent. Screens 3, 7 and 8 are the **deep** ones.
  1. Brief: booking imported from the OMS (order BB-0412, line items) + the brand’s email → numbered campaign setup, languages, locked assets.
  2. Agents: draft three concepts, check and fix, score, hand-off.
  3. **Checks (deep)**: `useCheckerRun` timeline (find → fix → re-check), `ScanViz` / `FixViz`, a Rule panel per check (`RULES`: rule text, source and version, owner, what it may auto-fix), override with a reason, audit log.
  4. Studio: edit by describing a change; comments (the ops comment explains why the strip needs the brand’s OK).
  5. Review: compare versions, approval chain.
  6. Versions: 7 versions × 2 languages, checked against each platform spec and exported in its format. **Nothing is sent here.**
  7. **Trafficking (deep)**: line items already exist from the booking. Each version is matched → uploaded (platform ID appears) → platform review → associated with a rotation rule → live. The Meta row is rejected (landing page didn’t load), fixed and resubmitted; the strip waits for the brand. Sync log maps our ID to each platform ID.
  8. **Delivery (deep)**: pacing per line item, creative share with pause/resume, alerts with one-click fixes (make Concept B the lead; add Pune to LI-03), all pushed to the ad server and logged.
  9. Reports.
  Real-world facts behind screen 7: GAM rotation types are even, optimised, manual weights and sequential; DV360 reviews a creative before it can serve and then it is assigned to a line item; Meta’s structure is campaign → ad set → ad (+ creative), creatives can’t be edited once created, and creative or targeting changes trigger a new review.
  It has its own small UI kit (`UI`, `Panel`, `Chip`, `Avatar`); keep product screens at 12–13px UI text.

Do not mention mCanvas anywhere. Say "Affinity’s apps" instead.

## 2. The story (do not reorder without asking)
One fictional campaign: **Bombay Bun Co.**, a Mumbai burger chain, ₹199 match-night combo, in
Affinity’s apps plus Instagram, YouTube and Google display. Ad ID `AD-0042`; versions `AD-0042-IN320`, `-MR300`, `-BN320`, `-VD15`, `-RM300`, `-IG916`, `-YT15`, `-GD320`.

**Locked brand assets rule:** the brand’s product photo and logo may be placed and resized, never redrawn, recoloured or cropped. The burger in `Ad.jsx` stands in for the brand’s product photo. In the `draft` state it is recoloured on purpose, so the Checker’s “Locked assets” check has something to fix.

Main slides (ids are URL hashes). There are **five agents**: Creative, Checker, Scoring, Placement, Insights.
1. `intro` 2. `today`
3. `northstar`: **product-led framing**. North star: share of campaigns live within one working day of the brief, with no ad rejected (baseline in month 1; 70% is an illustrative month-12 target). Four value pillars (save cost, grow revenue, reduce risk, open a new business), inputs, guardrails, and an “Is it worth it?” calculator (net of platform running cost; see “Recent content rules”)
4. `platform` (agent cards jump to indexes 6, 7, 8, 9, 10, 13)
5. `architecture`: **strategic view for a Director interview, readable in 30–45 seconds** (proposed production design). Left: five layers with one-line descriptions (experience; workflow and agents, with the five agents and human gates grouped inside the orchestrator; shared platform services; integrations, described as a proposed strategy; data and measurement), a cross-cutting row (security, governance, monitoring, audit trail) and one sequencing sentence. Right: “Our build philosophy” (Build / Integrate / Buy). No toggles, no per-box labels, no claims that competitors can’t copy it (say it compounds instead).
6. `type`: branding or performance?
7. `creative`: seven things it takes care of, including locked assets and **languages** (English and Hindi; each language’s copy approved once)
8. `checker`: find → fix → re-check on the shared `useCheckerRun` timeline (about 38 s); `ScanViz` while finding, `FixViz` while fixing
9. `scoring`: compliance 95, creative 73 → 86 suggestion
10. `approve`: studio and brand in one space
11. `placement`: **every slot, every platform** (merged): six placements (Affinity full screen, article box, homepage strip, scratch card; Instagram Stories; YouTube) shown in context with each placement’s spec
12. `lineitems`: **trafficking**: order → line items (targeting, flight, size, rotation) → creatives with weights and creative-level notes. `LINE_ITEMS` is exported and reused by the walkthrough. LI-03 shows language as its own line item, with the trade-off against creative-level language targeting
13. `dco`: framed as **inside line item LI-02** (breadcrumb: order › LI-02 › DCO template), viewer picker; ad assembled from approved parts incl. a Language slot
14. `insights`: Performance vs Branding metrics (cut by language too), element lift, next steps
15. `plan`

Language is a **dimension**, not its own slide: brief field, Creative agent item, Checker word lists, DCO slot (the Family viewer is shown in Hindi), line-item targeting (LI-03 creatives render in Hindi), walkthrough Versions (English/Hindi switch), Insights cuts. Hindi copy lives in `HI_A` / `HI_B` (story.jsx) and is rendered with `copy.lang = "hi"`, which switches the ad to Noto Sans Devanagari (loaded in index.html). Keep Hindi lines short; have a fluent reviewer check any new Hindi copy.

**Logo position is a platform rule, never a brand rule.** Each placement’s spec decides the logo zone. The brand decides logo clear space, colours, fonts and the locked assets.

Backup slides (`backup: true`, B key): cto-questions (quality, cost and speed, data and privacy, failure modes), personalise (Versions), cost, self-serve, first-90.

## 3. File map
- `src/App.jsx`: deck shell. Fixed 1440×900 canvas scaled to fit the window, nav pills, notes, keys.
- `src/styles.css`: light theme tokens, `.card`, `.opt`, `.hot`, `.phone`, layout.
- `src/components/ui.jsx`: `Frame` (slide layout), `Icon`, `useSteps`, `Reveal`, `Count`, `ease`, `rise`, `stagger`.
- `src/components/Ad.jsx`: the SVG ad.
- `src/components/ScratchCard.jsx`: the interactive scratch card.
- `src/slides/story.jsx`: story slides, `COL` colours and the `SLIDES` registry at the bottom.
- `src/slides/walkthrough.jsx`: product walkthrough screens (`AppWindow` mock) and the `WALK` registry.

## 4. APIs

`Frame` props:

| Prop | Purpose |
|---|---|
| `color` | the slide's agent colour |
| `icon` | brief, creative, checker, people, placement, live, insights or plan |
| `eyebrow`, `title`, `sub` | header text; `title` is JSX, with the highlighted phrase in `<em>` |
| `side` | 3 short strings for the side panel |
| `sideTitle` | side panel heading |
| `outcome`, `outcomeLabel` | the outcome panel and its label |
| `full` | hides the side panel |

`Ad` props (also `copy` for DCO: `{ kicker, headline, sub, cta, price, priceLabel, badge, light }`):
- `state`: `draft`, `fixed` or `final`. Each state is described below.
- `size`: `mrec` 300×250, `tall` 320×480, `strip` 320×50, `video` 320×180, `story` 180×320.
- `showZone`: shows the publisher's logo zone.
- `pins`: shows the issue pins.

`Ad` states:
- **`draft`:** "Damn," in the headline, logo top-right (publisher zone), no terms line, product photo recoloured. The Checker slide depends on these exact problems.
- **`fixed`:** all fixed; logo lockup top-left; terms line; light background with the price as text.
- **`final`:** dark match-night background with soft lights and a ₹199 badge.

Hotspot boxes in `story.jsx` (`CREATIVE_PARAMS`, `CHECKS`) are in the ad's own coordinates (300×250). If you move anything in `Ad.jsx`, update those boxes.

`useCycle(count, ms, delay)` auto-advances options until the viewer clicks one; `pick(k)` stops the cycle.

## 5. Copy rules (strict)
- Plain language that someone outside advertising understands. Explain terms the first time: brief, agent, placement, DCO.
- **No AI jargon** (no “AI”, “model”, “prompt”, “LLM”, “generated by AI”). Call agents “agents” and describe what they do. Light creative-industry terms are welcome: key visual, master, resizes, artboard, safe zone, CTA, proof, trafficking, brand guidelines. Don’t overdo it.
- No "X, not Y" and no slogan contrasts (not just / rather than / instead of). No AI filler (seamless, unlock, leverage, robust, elevate).
- Platform names (Affinity apps, Instagram, YouTube, Google display) are fine as destinations; never draw their logos. Platform rules on screen are labelled as examples.
- All numbers are illustrative. Don't add new statistics. Keep the existing ones consistent: about 4 days today and about 1 day with the platform; compliance score 95; creative score 73 → 86; versions A/B/C at 1.6/1.1/0.8%; +35% orders vs no-ad group; 0.2% unmatched; 1,240 versions (480 + 760); about 2 hours to brand sign-off.
- No real brands, logos, leagues or teams. Affinity and Opinary are fine (never mention mCanvas).
- Curly quotes and apostrophes (’ “ ”) in visible text.

## 6. Design rules
- Light “liquid glass” theme: an animated aurora background (`.aurora`: drifting colour orbs, a slow sheen, grain) under frosted-glass `.card` panels with a gradient edge. Corners are large (`--r-lg` 28px, `--r-md` 20px). Use `.card`, `.card.flat`, `.opt`, `.pill` and `.switch2`; don't invent new card styles.
- Each slide has one side card: “What it does” plus the Outcome. Keep to 3 short bullets.
- On phones, product screens restack: the icon rail hides and inner grids become one column (`.mobile .appshell` rules).
- Layout: at 1000px wide and above, the deck is a fixed 1440×900 canvas scaled to fit. Below 1000px the `.mobile` class switches to a natural scrolling layout; inline multi-column grids inside `.stagecard` collapse to one column. Check mobile at 390×844.
- Agent colours (`COL` in story.jsx; CSS variables in styles.css): creative `#0e9f8e`, checker `#e0533d`, scoring `#d6418f`, people `#6c5ce7`, placement `#e08a10`, insights `#2f6fde`.
- Fonts: `var(--display)` for headings, `var(--body)` for text, `var(--mono)` for IDs. No emoji.
- Everything must fit the 1440×900 canvas. Check at 1440×900 and 1280×720; the canvas scales, so nothing should clip.

## 7. Bugs already hit (don't repeat them)
1. Components defined inside other components remount and restart their animations. Keep them at module top level.
2. Store `setTimeout` and `setInterval` ids in variables, and clear both on unmount.
3. Use SVG arrows (`Arrow`); arrow glyphs may not render.
4. Don't set `style.transform` on animated `motion.*` elements.
5. Long SVG text overflows. The strip headline is 11.5px for that reason.
6. A wide nav made the whole shell overflow. The shell grid uses `minmax(0, 1fr)` and the nav collapses backups into one pill.

## 8. Verify every change
1. Run `npm run build`, then `npm run preview`.
2. Check each slide you touched at 1440×900 and 1280×720.
3. Confirm the console shows no errors.
4. On `platform`, clicking an agent card opens that agent's slide; "See how the product looks" opens the walkthrough.
5. On `placement`, the scratch card works when you click the "Scratch card" slot.
6. Search the copy for `, not `, `rather than` and `instead of`.

## 9. Working agreement
- Make the smallest change that does the job.
- Don't add dependencies or upgrade pinned versions.
- Ask before changing the story, brand, slide order or numbers.
- After a change, say which slides you checked and at what sizes.

## Presenting path (live, about 12 minutes)
Intro → North star → Platform → Architecture → Checker → Line items → Insights → Plan. Every other slide stays in the deck for questions and for the shared link; don’t delete them.

## Recent content rules
- North star calculator: campaigns a month, hours saved, rework hours avoided, cost per hour, platform running cost → net saving a month and a year, cost per approved ad (14 ads per campaign), payback on an illustrative ₹50 lakh build.
- Insights performance metrics: impressions 42 lakh, CTR 1.2%, conversion rate 6.3%, orders 3,180, cost per order ₹62, ROAS 3.4× (internally consistent; keep them that way). “How we test”: 10% holdout, one change at a time, call a winner only with enough views and a clear gap.
- Plan: each phase lists what ships, “Success looks like” metrics, and “Depends on”.

## Final audit (locked version)
- Build passes; no runtime errors on any of the 15 story slides, 5 backups or 9 walkthrough screens (font requests fail only when offline).
- No clipped content at 1440×900 or 1280×720; no sideways scroll at 390 px.
- Keyboard: arrows walk the 15 main slides, B toggles backups, W toggles the walkthrough.
- Delivery goals (LI-01 12 lakh, LI-02 16 lakh, LI-03 4 lakh, LI-04 8 lakh views) are consistent with 42 lakh campaign-to-date impressions across all platforms.
- The Trafficking screen states the assumption that Affinity’s apps are served from its own ad server.
