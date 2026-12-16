# Cost estimate (step 0 · before any heavy work)

Inspired by the *precost* skill. It is an **estimate**, not the metered bill. 1 Cowork credit ≈ US$0.01.

## 1 · Start from the brief
`brief.json → cost` has the scope the organiser chose in the Studio (`items[]` with `id`, `label`, `credits`) and the total. Recompute with the table below if the real inputs differ (e.g. the deck has 60 slides, or there are more videos).

| Scope item | Credits (Auto) |
|---|---|
| **Base app** — 1 language, up to 3 sections, hero, agenda, KPIs, footer, “Download app (HTML)”, build + validation | **1,000 (minimum, always included)** |
| Each extra section beyond 3 | +120 |
| Each extra language (full translation, same structure) | +200 |
| Deck 21–40 slides / more than 40 slides (.pptx is heavy to read) | +150 / +300 |
| Prompt lab | +150 |
| Challenge + use cases + jury scorer (hackathons) | +250 |
| Q&A section | +100 |
| Speakers from Work IQ (roles, photos) | +150 |
| Downloads section | +50 |
| “How it was made” | +50 |
| Each video handled in Cowork (trim, poster, pop-up) | +60 |
| Transcript update (recap + Q&A) | +400 |
| Speaker highlights in every section (voices) | +200 |
| Scheduled automatic update (setup now) | +100 — the run itself ≈ 500–700 on the day |

Many videos or big local video files are done in **GitHub Copilot**, not in Cowork: they use GitHub Copilot requests, not Cowork credits (`references/videos.md`).

**Range**: show `total × 0.85` – `total × 1.3`, rounded to 50. **Never show or accept a total below 1,000.**

## 2 · Model
- Recommend **Auto** (default). The table assumes Auto.
- A premium model forced by hand can cost **up to ×2**; lighter models cost less but this is a long, multi-file task and the quality drops.
- Say it in one line on the card.

## 3 · Card (render inline with the render-ui skill if available; otherwise the same facts as a short table)

```json
{
  "type": "AdaptiveCard", "version": "1.6",
  "body": [
    { "type": "TextBlock", "text": "Event app · cost estimate", "weight": "Bolder", "size": "Medium" },
    { "type": "Badge", "text": "ESTIMATE", "style": "Accent" },
    { "type": "FactSet", "facts": [
      { "title": "Model", "value": "Auto (recommended)" },
      { "title": "Estimated cost", "value": "≈ 1,700–2,600 credits · ≈ $17–26" },
      { "title": "Scope", "value": "2 languages · 5 sections · lab · Q&A · 3 videos" },
      { "title": "Later (on the event day)", "value": "Transcript update ≈ 500–700 credits" },
      { "title": "Minimum", "value": "1,000 credits for a complete app" }
    ]},
    { "type": "TextBlock", "wrap": true, "size": "Small", "weight": "Bolder", "text": "Make it leaner" },
    { "type": "TextBlock", "wrap": true, "size": "Small", "text": "• One language first (−200 each)  • Fewer sections (−120 each)  • Videos in GitHub Copilot  • Speaker highlights after the event" },
    { "type": "TextBlock", "isSubtle": true, "wrap": true, "size": "Small",
      "text": "Estimate only — not the metered bill. The real cost depends on the model, the size of the deck and transcript, and what actually runs; check /cost after the task. Leave the model on Auto. This estimate is advisory, not a spending limit." }
  ]
}
```

Add a line per item (label · credits) under the card or in an expandable list.

## 4 · Decision
Ask with AskUserQuestion: **Accept** · **Reduce scope** · **Add scope**.
- Reduce / Add → ask which items (multi-select from the table), recompute, show the card again. If a reduction would go under 1,000, keep the base and say that 1,000 is the minimum for a decent app.
- Accept → write the final scope into `event-app/scope.json` and follow it. Do not silently add scope later; if something new is needed, show the delta first.
- At delivery, compare the estimate with `/cost`.
