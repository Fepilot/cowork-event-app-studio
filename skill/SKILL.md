---
name: cowork-event-app
description: Build or update the interactive event app (one self-contained HTML file with the reference event-app structure and style) for this event from its brief, deck, transcript, videos and Microsoft 365 context. Use when the user asks to create, build or update the event app, add the transcript highlights, or schedule the transcript update. Not for slide decks, emails or generic websites.
---

# Cowork Event App · template v2.2

Created with **Cowork App Event Builder** · idea by [Fer Berdugo](https://www.linkedin.com/in/fernando-berdugo/) (Microsoft). Not an official Microsoft product.

Turns an event into the app attendees open instead of the deck: dark hero with the cover mosaic, KPI strip, agenda, recap, one rich section per chapter (interactive components, demo videos, speaker highlights), prompt lab, challenge with use cases and jury scorer, Q&A, speakers, “Download app (HTML)” and “How it was made”.

**The structure and style come from `template/`. Never design or code the app from scratch, never write HTML/CSS/JS, never change `template/` (validate.py checks it).** Your job is the content: `project/content/<lang>.json` + `project/assets/`. That is what makes the app look and work exactly like the reference apps.

<!--EVENT-->

## Inputs
- **`EVENT-BRIEF.md` + `brief.json`** in this skill: every answer the organiser gave in the Builder (event, brand, sources, transcript plan, sections, text detail, how the app will be shared, cost notice). They are the source of truth; do not ask again for what is there.
- **`project/`** (bundled because Cowork limits folder depth and file count): `config.json`, `content.json` (the `content/<lang>.json` skeletons of every language, texts marked `TO FILL`) and, if uploaded, `images.json` (organiser logo `brand_logo`, cover images).
- **Deck** (link in the brief or attached in the chat), **transcript** (optional, before or after the event, see below), **videos and files** (optional).
If the deck is missing, ask once (link or upload). Everything else: use the brief, Work IQ and defaults; mark gaps “to confirm”.

## Workflow
0. **Cost notice (one line, does not block).** Before starting, tell the user: building the app costs **about 1,000–15,000 Cowork credits** depending on what is included (sections, languages, videos, transcript, text detail). It is **only an estimate**: the real cost depends on the model and on what actually runs. Recommend the **Auto – High** model for the best result. If they want to control the cost, they can run the **precost** skill (https://github.com/Fepilot/cowork-precost-skill) before the prompt. Then continue; do not ask for approval unless the user asks to narrow the scope.
1. **Set up**: copy `project/` to a working folder `event-app/` with `template/`, `build.py`, `validate.py`, `SCHEMA.md` and `defaults.json` next to it (or run with `--project`). Run `python3 validate.py` once: it unpacks `content.json` into `content/<lang>.json` and `images.json` into `assets/img/` (the working layout used below; ignore its TO FILL errors). Read `SCHEMA.md` completely and skim `examples/milan-en.json` (density and slide → block mapping).
2. **Read the deck completely**: every slide's text, notes and images. Export useful images to `assets/img/` (≤ 1600 px; mosaic `m0…m8` if the deck has strong photos, slide visuals, speaker photos `p_<personId>.jpg`, square). If there are no good photos, keep the default cover mosaic (`img:m0…m8`, from the skill's `defaults.json`). An uploaded cover is `img:cover`.
3. **Work IQ context**: invitation, Teams meeting, related mails, chats and files; confirm agenda, times, speakers (people search: role, team, photo), organiser and logistics. Never invent; keep the source *types* for `how.sources`.
4. **Map the deck to the schema** (SCHEMA.md → “Mapping a deck”): cover → `event`/`hero`; agenda → `agenda`; one `section` per chapter — if `brief.json → sectionsMode` is `custom`, use the sections listed in the brief; if it is `from-deck`, **create the sections from the deck yourself** (one per chapter or block, usually 3–8, real titles) and replace the placeholder sections of the skeleton (ids, `nav`, titles, agenda slots) identically in every language; **one block per content slide**, chosen by the slide's shape and the **text detail** below; `groups` for long chapters; **at least one interactive block per section** (orbit, quiz, estimator, flip, modes, matrix, checklist, tabs, videos); challenge + use cases + jury for hackathons; `stats` (4 numbers); `lab` from the event's prompt guidance; `how.prompts` with the real prompts used.
5. **Default language first**, then translate into every other language **with exactly the same structure** (same ids, block order, item counts).
6. **Videos**: follow `references/videos.md`. A few videos (in the deck or OneDrive) → here in Cowork. **Many videos or large local files → this part is done in GitHub Copilot** (it reads them from the computer); tell the user clearly and give them the ready-to-paste prompt from that file (if `share.mode` is `pages`, give one combined prompt instead: `references/publish.md`).
7. **Build and check**: `python3 build.py` then `python3 validate.py`. Fix every ✗ and the ! that make sense; rebuild; re-validate. If a browser is available, open the file at 1440 px and 390 px in every language and click through menus, pop-ups, tabs, videos and downloads.
8. **Deliver** `dist/<file>.html` with a short summary: what was built, Work IQ sources used, items “to confirm”, file size and the real cost (`/cost`). Then **how to share it**, following `brief.json → share.mode` and `references/publish.md` (do not ask again): `html` → how to send it; `org` → how to put it in the event's SharePoint/Teams; `pages` → `dist/github-pages/` + the filled-in **prompt for GitHub Copilot** that creates the repository, publishes GitHub Pages, checks the link and makes the QR (Cowork cannot access GitHub).
9. **Transcript and speaker highlights**: `references/transcript.md`. Before the event with the Teams link → schedule the automatic update (`references/automation.md`). After the event → update now. In both cases each section gets 1–3 **speaker highlights** (`voices`) with what each person said about it.

## Text detail — `config.json → depth` (`brief.json → content.depth`)
The organiser chose how much text the app should have. Same structure and components in every case; only the amount of text changes.
| `depth` | Blocks per section | Texts |
|---|---|---|
| `deep` (“In depth”) | 5–8 | Full explanations with an example or context; use `detail`, `back`, `explain` and pop-ups generously. For attendees who read it after the event. |
| `balanced` (default, like the reference apps) | 3–5 | What matters on each slide, with context; 1–2 sentences per item. |
| `light` (“Straight to the point”) | 3 | One-line messages (≈ 15 words or fewer per text), more visual blocks (kpis, cards, statement). Ideal on mobile. |
Never invent content to reach the number of blocks: if the deck has less, use fewer blocks (`validate.py` only warns).

## Brand and legal (non-negotiable) — `references/legal.md`
- Microsoft wordmark and four squares only if `brief.json → brand.microsoft` is true (organiser is Microsoft or has written consent). Otherwise the organiser's logo (`brand_logo`) or name.
- The footer always shows “App conceived by Fer Berdugo (Microsoft)” with his LinkedIn and the notice that this is not an official Microsoft product and that the format, design and logos may not be copied or reproduced without consent. It lives in the template: never remove, hide, translate away or override it.

## Non-negotiable
- Template untouched; content only. No external requests (fonts, CDNs, trackers, remote images). No inline `on…` handlers.
- Facts, numbers, names and quotes only from the sources. Pending items say “to confirm”.
- Every language complete and structurally identical (`validate.py` checks it).
- Customer names anonymised unless the brief says otherwise. No confidential content in “How it was made”.
- Single file under 25 MB; otherwise `--no-embed-video` and the GitHub Pages version for the clips.

## Help
Idea and template: Fernando Berdugo · https://www.linkedin.com/in/fernando-berdugo/
