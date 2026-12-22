# Content schema · Cowork Event App template v2.2

The app is **data-driven**: you never write HTML, CSS or JavaScript. You write one `content/<lang>.json` per language, put the media in `assets/`, and run `python3 build.py`. Every language file must have **exactly the same structure** (same ids, same blocks, same number of items); only the text changes.

Reference: `examples/milan-en.json` is the Milan app rebuilt with this template. Copy its density and its way of turning slides into components.

## Project layout

```
config.json            slug, languages, defaultLanguage, style, accent, brand{microsoft,name}, github, maxMB, modules, videos{key:{duration}}
content/<lang>.json    the content (this document)
assets/img/<key>.jpg   images → reference them as "img:<key>"   (photos: p_<personId>.jpg are used automatically; brand_logo.png = organiser/event logo)
assets/video/<key>.mp4 videos → "vid:<key>"   (poster: "img:<key>" or an image named poster_<key>)
assets/files/<key>.*   downloads → "file:<key>"
template/              shell.html, app.css, app.js  (do not edit — validate.py checks it)
defaults.json          default cover: mosaic m0…m8, hero_bg, l_cowork (used when assets/img has no file with that key)
build.py · validate.py
```

`config.json` → `style`: `ms-event` (default: Microsoft navy, the Madrid / Milan / Ventas look) · `copilot` (deep purple Copilot Glow) · `cobrand` · `custom`. With `cobrand`/`custom`, set `"accent": "#RRGGBB"` (darkened automatically to stay readable). **The hero is always dark** (gradient + glow + the event photo blended on top) in every style; only the hue changes.

`config.json` → `brand`: `{"microsoft": true|false, "name": "<organiser or event brand>"}`. `microsoft: true` shows the Microsoft wordmark and the four squares (only when the organiser is Microsoft or has Microsoft's written consent). With `false`, the header and footer show `assets/img/brand_logo.*` (or `name` as text) and the hero shows the logo chip instead of the squares. The footer **always** carries the attribution “App conceived by Fer Berdugo (Microsoft)” with his LinkedIn and the legal notice (not an official Microsoft product; no copying of the format, design or logos without consent). It is part of the template and cannot be removed or overridden from `content.ui`.

Default cover: if the deck has no good photos, keep `hero.mosaic` = `img:m0` … `img:m8` and `hero.background` = `img:m4` (the Madrid / Ventas people mosaic from the skill's `defaults.json`). If the organiser uploaded a cover, it is `assets/img/cover.jpg` → `hero.background: "img:cover"`.

## Page structure (fixed order)

| Region | Key | Notes |
|---|---|---|
| Header | (auto) | Microsoft wordmark (if `brand.microsoft`) + organiser logo, `event.short`, menu built from the regions below, language switcher, “Download app (HTML)” |
| Hero | `event`, `hero` | title, badge, tagline, date · time · place, 2 CTAs, `mosaic` of 6–9 deck images, `background` (photo blended into the dark hero; default = first mosaic image), “Made with Copilot Cowork + Work IQ” card. `layout`: `mosaic` (≥ 3 images) or `photo` (one strong photo, KPIs shown as glass cards inside the hero) — automatic when omitted |
| Status strip | `status` | `{ "state": "upcoming" \| "updated", "date": "26 November" }` (omit → derived from `recap.pending`) |
| KPI strip | `stats` | exactly 4 `{value, label}` taken from the deck |
| Agenda | `agenda` | `items[]: {start, end, title, text, kind: talk\|break\|work\|pitch\|award, people[], section}` + optional `tables.items[]` (team/table names) |
| Recap | `recap` | before the event: `{ "pending": true }` · after: `{title, intro, people[], kpis[3]{label,value}, note, summary, learnings[], next[]}` |
| Topic sections | `sections[]` | one per chapter of the deck (see below) |
| Lab · prompt builder | `lab` | `{kicker, title, intro, fields[]{id,label,placeholder,hint,prefix}, examples[]{label, values{fieldId:text}}, checks[]{label, fields[]}}` |
| Challenge | `challenge` | `{kicker, title, intro, people[], cta{label,href}, pitch{title, parts[]{value,label}, slot, format, focus[]{icon,title,text}}, criteria[]{weight,title,text}, scoreTexts[3], jury[personIds], prize{kicker,value,title,text}, canvas{kicker,title,text,bullets[],file,image,button}}` |
| Use cases | `usecases` | `{title, intro, areas[]{id,label,icon}, items[]{area,title,summary,kpi,tags[],today,steps[],inputs[],output,value[],risks,after}}` — shown inside the challenge when there is one; `"placement": "standalone"` for its own section |
| Q&A | `qa` | `{kicker,title,intro, topics[]{id,label}, origins[]{id,label}, items[]{id,topic,origin,q,a,who,time}}` |
| Speakers | `people` | `{kicker,title, groups[]{id,title}, items[]{id,name,role,org,group,photo,linkedin,section,topic,color 0-4}}` (jury listed only in the challenge) |
| Download | `downloads` | the app itself is always offered; `app{bullets[],image}`, `items[]{title,text,file,image,meta,button,href}` |
| How it was made | `how` | `{kicker,title,intro, prompts[]{title,text}, sources[]{icon,title,text}, time{cowork,manual,note}, costs{head[],rows[][],caption}, author{person,role}}` |
| Speaker voices | `voices[]` | `{id, person, time, section, after, verb, teaser, quote, points[], qa[]}` — bubble placed after the block whose `id` = `after` (or at the end of `section`). Special `after` values: `agenda`, `pitch`, `criteria`, `lab`, `how`, `<topicId>:start` |
| Footer | `footer` | `{organizer, note, contact}` — the attribution to Fer Berdugo + legal notice are added automatically below |

Optional: `meta{title,description}`, `ui{}` to override any interface string (needed for languages other than en, es, it, fr, de, pt).

## Topic sections

```json
{ "id": "cowork", "nav": "Cowork", "kicker": "Cowork · 09:40", "title": "Copilot Cowork", "intro": "One sentence.",
  "people": ["paolo"], "tone": "alt",
  "groups": [ { "title": "What it is", "topics": [ { "id": "cw-what", "title": "What Copilot Cowork is", "icon": "sparkle", "hint": "· tap one" } ] } ],
  "blocks": [ { "type": "cards", "topic": "cw-what", "id": "cw-what-b", "title": "optional", "hint": "optional", "note": "optional", "link": {"label": "…", "href": "#finops"}, "...": "type fields" } ] }
```

- `tone`: `""` (white), `alt` (grey), `dark` (navy). Omit to alternate automatically.
- `groups` (optional): use when a section has more than ~8 blocks. It creates the sub-index at the top of the section **and the dropdown in the menu**. Each block declares its `topic`; the first block of each topic prints the topic heading.
- Aim for **3–8 blocks per section**. Every content slide becomes a block. A plain slide `image` block is the last resort (max 25%).

## Block library (27 types)

| type | Use it for (slide pattern) | Fields |
|---|---|---|
| `cards` | 2–6 boxes with icon + title + text | `cols 2-4`, `style: icon\|pillar\|plain`, `items[]{icon,title,sub,text,color: red\|green\|blue\|yellow\|purple}` |
| `modes` | options/levels the audience can compare (“4 ways of working”, “6 questions”) | `items[]{label,title,text,tag,detail}`, `featured`, `labelPrefix` — interactive, shows `detail` |
| `steps` | maturity model, phases, staircase | `style: stairs\|numbered`, `items[]{label,title,text}` |
| `flow` | process with arrows (input → steps → result) | `start`, `steps[]`, `end`, `result` |
| `list` | numbered key points, optionally next to a video/image | `items[]`, `media{video,poster,title,caption,image}` |
| `matrix` | comparison table with ★/✓ (tool × task) | `cols[]`, `rows[]{label,values[0\|1\|2],detail}`, `legend[2]`, `rowHeader` — tap a row |
| `checklist` | self-check rule (“3/3 rule”) | `items[]{title,text}`, `verdicts[]` (items+1, one per score) |
| `tabs` | 2–5 themes/announcements with details | `items[]{label,title,sub,text,cards[]{title,text,badge,alt},aside{title,items[]{title,text}}}` |
| `compare` | before/after, path A vs path B, without/with | `a{label,title,items[]}`, `b{…}` |
| `kpis` | big numbers, prices, sizes | `items[]{value,label,text,highlight}` |
| `quote` | a strong quote | `text`, `person` or `by`, `role` |
| `callout` | news, announcement, external link | `kicker`, `title`, `text`, `link{label,href}` |
| `media` | slide with a photo/screenshot + message | `image` or `video`, `kicker`, `heading`, `text`, `bullets[]`, `side: left\|right`, `caption`, `link` |
| `image` | a diagram that cannot be rebuilt | `image`, `caption`, `alt` |
| `video` | one demo video | `video`, `title`, `duration`, `poster`, `caption` |
| `videos` | several demo videos with their prompts | `items[]{video,poster,label,title,text,duration,prompt}` |
| `columns` | roadmap, lists per category, tips | `items[]{icon,title,items[]}` |
| `faq` | Q&A inside a section | `items[]{q,a}` |
| `prompts` | copyable prompts | `items[]{title,text}` |
| `hub` | platform/architecture diagram | `left{title,text}`, `center{title,text,items[]}`, `right{…}`, `caption` |
| `banner` | one strong line (“Intelligence + Trust”) | `items[]` or `text` |
| `statement` | a closing sentence in large type | `text` |
| `table` | any data table | `head[]`, `rows[][]`, `caption` |
| `orbit` | an ecosystem around a centre (Work IQ sources, platform, partners) | `center{title,text}`, `nodes[]{icon,title,label,text,items[]}` (3–8), `featured` — tap a node |
| `quiz` | knowledge check at the end of a section | `items[]{q, options[], answer (0-based), explain}` — scores and lets people retry |
| `estimator` | “how much would it cost / save” slides | `options[]{label,text,value}`, `sliders[]{label,min,max,step,value,unit}`, `result{label,unit,note}`, `cost{rate,prefix,suffix,decimals,label}` — result = option value × each slider; cost = result × rate |
| `flip` | myths vs reality, before/after, term → meaning | `items[]{icon, front, label, back}` — tap to flip |

Icons: mail, calendar, download, doc, chat, people, person, db, flow, rocket, bulb, search, sparkle, edit, eye, check, shield, lock, globe, chip, plug, clock, pin, copy, arrow, qr, bot, mic, upload, usercheck, chart, play, cloud, trophy, target, loop, x, grid, coins, star, gear, team, truck, money, factory, heart, megaphone, cart, bank, leaf, cap, scale.

## Mapping a deck (how Milan was done)

1. Cover slide → `event` + `hero`. Agenda slide → `agenda`. Speaker slide → `people` (+ photos `assets/img/p_<id>.jpg`).
2. Each chapter divider starts a `section`. Every following slide becomes one block: pick the type by the **shape** of the slide (grid of boxes → `cards`; comparison → `compare`/`matrix`; numbered process → `flow`/`steps`; big numbers → `kpis`; screenshot + text → `media`; video → `video(s)`).
3. Long chapters (> 8 slides) get `groups` → sub-index + dropdown.
4. **At least one interactive block per section**: `modes`, `checklist`, `matrix`, `tabs`, `orbit`, `quiz`, `estimator`, `flip`, `videos`. End long sections with a short `quiz`; turn numbers slides into an `estimator`; turn ecosystem diagrams into an `orbit`; turn myths/FAQ slides into `flip` cards.
5. Hackathon/workshop: the challenge slides → `challenge` (pitch format, jury criteria with weights, jury, prize) and the use-case slides → `usecases` (anonymised).
6. `stats` = the 4 numbers that best describe the day. `how` = the real prompts used with Cowork.
7. After the event (transcript): fill `recap`, `voices` (1–3 per section, placed with `after`), `qa`, set `status.state = "updated"`.

Text: short and visual. Titles ≤ 8 words, card texts ≤ 25 words, no paragraph longer than 60 words.
