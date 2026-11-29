# CLAUDE.md: Creative Platform interview deck

Read this whole file before changing anything.

## 1. What this is
A clickable slide deck (React 18 + Vite 5 + Framer Motion 11), hosted on Vercel. Deven Shah
presents it in the last 10–15 minutes of an interview with Vijay Mehta, CTO at Affinity Global
Advertising, for Director, Product of Affinity's internal **Creative Platform**. It is also sent
to people who don't work in advertising, so **anyone must be able to follow it without a presenter**.

There are **two tracks**, switched in the top bar or with the W key:
- **The story** (`src/slides/story.jsx`): the 10-slide narrative plus backup slides.
- **Product walkthrough** (`src/slides/walkthrough.jsx`): five screens of how the product looks (brief intake, agents at work, shared workspace, platforms, library).

Do not mention mCanvas anywhere. Say "Affinity’s apps" instead.

## 2. The story (do not reorder without asking)
One fictional campaign: **Bombay Bun Co.**, a Mumbai burger chain, ₹199 match-night combo, in
Affinity’s apps plus Instagram, YouTube and Google display. Ad ID `AD-0042`; versions `AD-0042-IN320`, `-MR300`, `-BN320`, `-VD15`, `-RM300`, `-IG916`, `-YT15`, `-GD320`.

**Locked brand assets rule:** the brand’s product photo and logo may be placed and resized, never redrawn, recoloured or cropped. The burger in `Ad.jsx` stands in for the brand’s product photo. In the `draft` state it is recoloured on purpose, so the Checker’s “Locked assets” check has something to fix.

Main slides (ids are URL hashes):
1. `intro`: what we're building, in one line, with the four agents and three outcomes
2. `today`: a brand emails a brief; six manual steps; about 4 days in total
3. `platform`: one brief, four agents, two human checks; **agent cards are clickable** and jump to the agent slides (story indexes 3, 4, 5, 6, 8)
4. `creative`: Creative agent; click the six things it takes care of and see them highlighted on the ad
5. `checker`: Checker agent; seven checks run automatically (file works, words, copying, locked assets, brand rules, publisher rules, legal), problems are found, then fixed (draft → fixed)
6. `approve`: studio and brand in one shared space; prompt edit, then brand approves in one round
7. `placement`: Placement agent; click a booked slot to see the ad in context (phone, video, interactive scratch card)
8. `platforms`: one ad, many platforms; each platform’s rules and the version picked (rules are labelled as examples)
9. `insights`: Insights agent; tabs for what happened, what worked, what we do next
10. `plan`: three phases, five metrics, first 30 days

The `platform` slide also shows the **shared workspace layer** and a button that opens the walkthrough.

Backup slides (`backup: true`, B key): workflows, personalise (Versions), cost, self-serve, first-90.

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

`Ad` props:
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
- Plain language that someone outside advertising understands. Explain terms the first time: brief, agent, placement.
- No "X, not Y" and no slogan contrasts (not just / rather than / instead of). No AI filler (seamless, unlock, leverage, robust, elevate).
- Platform names (Affinity apps, Instagram, YouTube, Google display) are fine as destinations; never draw their logos. Platform rules on screen are labelled as examples.
- All numbers are illustrative. Don't add new statistics. Keep the existing ones consistent: about 4 days today and about 1 day with the platform; compliance score 95; creative score 73 → 86; versions A/B/C at 1.6/1.1/0.8%; +35% orders vs no-ad group; 0.2% unmatched; 1,240 versions (480 + 760); about 2 hours to brand sign-off.
- No real brands, logos, leagues or teams. Affinity and Opinary are fine (never mention mCanvas).
- Curly quotes and apostrophes (’ “ ”) in visible text.

## 6. Design rules
- Light theme with a liquid background: drifting pastel blobs (`.liquid`) under frosted-glass `.card` panels. Use `.card`, `.card.flat`, `.opt` and `.pill`; don't invent new card styles.
- Agent colours (`COL` in story.jsx; CSS variables in styles.css): creative `#0e9f8e`, checker `#e0533d`, people `#6c5ce7`, placement `#e08a10`, insights `#2f6fde`.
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
