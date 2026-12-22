# Cowork App Event Builder

**Live:** https://fepilot.github.io/cowork-event-app-studio/ · **Short link:** https://aka.ms/cowork-event-app-studio

A free web app for customers, partners and companies who want to run their own **Copilot Cowork hackathon or event** and give attendees an interactive event app — with the same structure and style as these examples: [Agentathon](https://aka.ms/agentathon-cowork-madrid) · [Hackathon](https://aka.ms/hackathon-cowork-milano) · [Sales & Service AI](https://aka.ms/ventas-servicio-ia-madrid).

1. **Answer** a few questions by event type (hackathon, workshop, briefing, enablement, keynote…): name, date, brand and logo, cover, deck, speakers, videos, transcript, sections (yours, or created by Cowork from the deck) and **how much text** the app should have (in depth · balanced · straight to the point).
2. **Review** a live mock-up (desktop and mobile) of how the app will look.
3. **Download** a personalised skill (`.zip`) and upload it to **Copilot Cowork › Plugins › Add › Upload**. Then paste the kickoff prompt in a new chat.

Everything runs in the browser: no answer, logo or image is sent to any server.

## What the skill does in Cowork

- **Builds the app** from the deck, the brief and Microsoft 365 context (Work IQ) with the reference template v2.2, validates its structure and delivers one HTML file (plus a GitHub Pages version).
- **Explains how to share it**, as chosen in the Builder: send the HTML, keep it inside the organisation (SharePoint/Teams), or a public GitHub Pages link — in that case it hands over a ready-to-paste GitHub Copilot prompt that creates the repository, publishes the site, checks the link and makes the QR code (`references/publish.md`).
- **Videos:** a few videos are added in Cowork; many or local videos are added afterwards with **GitHub Copilot**, using the prompt the skill gives you.
- **Transcript:** before the event (give the Teams link and Cowork schedules the update when the meeting ends) or after it (attach it). Each section shows the speakers' highlights (“voices”) and the Q&A comes from the transcript and the meeting chat.

## Cost

Building an app costs **between about 1,000 and 15,000 Cowork credits**, depending on what you include (sections, languages, videos, transcript, amount of text). It is always an estimate: the real cost depends on the model and on what actually runs. **To control the cost**, run the [precost skill](https://github.com/Fepilot/cowork-precost-skill) before the prompt to gauge what you can spend. We recommend the **Auto – High** model for the best result.

## Repository

| Path | What |
|---|---|
| `index.html` | The builder (single file, kit and example thumbnails embedded) |
| `studio/index.src.html` · `studio/pack.py` | Builder source and packer (`python studio/pack.py` → `studio/index.html`) |
| `skill/` | Skill kit included in every download: `SKILL.md`, `build.py`, `validate.py`, `SCHEMA.md`, `references/`, `template/`, `defaults/`, `examples/`. The download stays within Cowork's limits (SKILL.md + ≤ 20 files, ≤ 3 folder levels): default images travel as `defaults.json`, the project as `content.json` + `images.json` |

## Legal

Idea and template by [Fer Berdugo](https://www.linkedin.com/in/fernando-berdugo/) (Microsoft). **Cowork App Event Builder is not an official Microsoft product and is not endorsed by Microsoft.** Microsoft, Microsoft 365, Copilot, Teams and their logos are trademarks of the Microsoft group of companies. Copying or reproducing the format, the design or the Microsoft logos without prior consent is not allowed. Apps created with the builder always include this attribution and notice in the footer. Organisers may use their own company or event logo; the Microsoft logo may only be used when the organiser is Microsoft or has written permission.

© Fer Berdugo. All rights reserved.
