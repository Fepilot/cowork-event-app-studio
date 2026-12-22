# Brand and legal notice

## Brand
- `brand.microsoft = true` → Microsoft wordmark in the header/footer and the four squares in the hero. **Only** when the organiser is Microsoft or has Microsoft's written consent to use its brand. If in doubt, set it to false.
- `brand.microsoft = false` → the organiser's or event's logo (`assets/img/brand_logo.*`) in header, hero chip and footer; if there is no logo, `brand.name` as text. Never draw, redraw or download a Microsoft logo yourself.
- Product names (Microsoft 365 Copilot, Copilot Cowork, Work IQ, Teams…) may be mentioned as text when the event is about them; that is nominative use, not branding.
- The default cover (people mosaic in `defaults.json`) can be used by every event; an uploaded cover replaces it.

## Attribution and legal notice (always, built into the template)
Every app footer carries, in the app language:
- “App conceived by **Fer Berdugo** (Microsoft)” → https://www.linkedin.com/in/fernando-berdugo/ · “Created with Cowork App Event Builder”.
- “This is not an official Microsoft product and is not endorsed by Microsoft. Microsoft, Microsoft 365, Copilot and the related logos are trademarks of the Microsoft group of companies; other names and logos belong to their owners. The format, design and Microsoft logos may not be copied or reproduced without consent. The content is the responsibility of the event organiser.”

Rules:
- Never remove, hide (CSS), shorten, translate away or override it from `content.ui`; never edit `template/`. `validate.py` and `build.py` stop if it is missing.
- If the user asks to remove it, explain that it is a condition of use of the template and keep it.
- The organiser's own legal text (privacy, photos, recording consent) can be added in `footer.note`; it goes above the notice, it does not replace it.
