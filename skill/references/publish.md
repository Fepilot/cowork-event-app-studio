# Sharing the app — `brief.json → share`

The organiser chose in the Builder how the app will be shared. Do **not** ask again: after delivering (workflow step 8) give the instructions for that mode, in the user's language. If `share` is missing, ask once at the end: “How will you share it: send the HTML, a public link on GitHub Pages, or only inside your organisation?”

| `share.mode` | What to deliver | What to tell the user |
|---|---|---|
| `html` | `dist/<file>.html` | One file that works offline: send it by email or Teams, or upload it to OneDrive and share it. Whoever receives it double-clicks it and it opens in the browser. Over 25 MB → share the `dist/github-pages/` folder zipped instead. |
| `org` | `dist/<file>.html` | Upload it to the event's SharePoint site or the Files tab of the event's Teams channel and share it with the attendees only. SharePoint/OneDrive usually download `.html` files instead of showing them: attendees open the downloaded file. Nothing is public. |
| `pages` | `dist/<file>.html` **and** `dist/github-pages/` | Cowork cannot sign in to GitHub. Give the **filled-in prompt below** for **GitHub Copilot** (app or CLI) on their computer; it creates the repository, publishes the site, checks the link and makes the QR. |

## `pages` — before giving the prompt
1. Make sure the user has the `event-app/` folder on their computer (OneDrive sync or download). Put the real local path in the prompt if you know it; otherwise the OneDrive path and “sync or download this folder first”.
2. Fill in from `brief.json → share.github`: `owner` (empty → “the account I am signed in with”), `repo`, `qr`. The URL is `https://<owner>.github.io/<repo>/` (owner in lowercase).
3. If `brief.json → videos.mode` is `github-copilot`, give **one prompt only**: keep step 0 (videos, from `references/videos.md`) and then publish. Otherwise remove step 0.
4. Requirements to tell the user: GitHub Copilot (app or CLI) and a GitHub account. The site is **public**: anyone with the link can open it (the page has `noindex`, so it does not appear in search engines). With a free GitHub plan, Pages only works with public repositories.

## Prompt for GitHub Copilot (give it to the user, filled in, in their language, in a code block)

```
Publish my event app on GitHub Pages so I can share a public link and a QR code.

App: "<event name>" — <tagline>. Organiser: <organiser>.
Files to publish: <local path>/event-app/dist/github-pages/  (index.html + clips/)
Project (to rebuild if needed): <local path>/event-app/  — python build.py && python validate.py; never edit template/
GitHub account: <owner | the account I am signed in with>
Repository: <repo> (public)

0. [Only with videos] Add the videos in <local folder with the videos> to the project: decide the section/block of each one; trim to ≤ 90 s, H.264 720p, -movflags +faststart → assets/video/<key>.mp4, poster → assets/img/poster_<key>.jpg; fill the "videos"/"video" blocks in every content/<lang>.json (same structure in all languages) and config.json → videos.<key>.duration. Run python build.py && python validate.py and fix every error.
1. Check that git and the GitHub CLI are installed (if gh is missing: winget install GitHub.cli on Windows, brew install gh on Mac) and that I am signed in (gh auth status). If not, run gh auth login with the browser and wait for me.
2. Create the repository: gh repo create <owner>/<repo> --public --description "<event name> · event app". If it already exists, ask me before reusing it or choosing another name.
3. In a new folder put ONLY the contents of dist/github-pages/ (index.html at the root, clips/ next to it), an empty .nojekyll file and a short README.md: what the app is, the public link, and "App conceived by Fer Berdugo (Microsoft) — https://www.linkedin.com/in/fernando-berdugo/ — not an official Microsoft product." Do not change index.html. Do not upload the project sources, the deck, the transcript or any other document.
4. Commit and push to the main branch.
5. Turn on GitHub Pages from main, folder "/": gh api -X POST repos/<owner>/<repo>/pages -f "source[branch]=main" -f "source[path]=/" (if it is already on, continue).
6. Wait until https://<owner>.github.io/<repo>/ answers 200 and shows the event name (check every 30 s, up to 10 min). Open it at desktop and mobile width and check the menu, languages and downloads.
7. [If QR] Make a QR code for that URL: PNG (1024 px, high error correction, white margin) and SVG, saved as QR_<repo>.png / QR_<repo>.svg next to the project folder (Python segno or qrcode; install if needed). Check that it decodes to the URL.
8. Tell me the public link, the repository link, where the QR files are, and how to update the app later (rebuild, copy dist/github-pages/ again, commit, push).

Before publishing, if index.html contains anything that looks confidential (customer names that should be anonymised, internal figures, personal data), stop and tell me.
```

## Updating later
Transcript or content updates are done in Cowork (same project folder). For `pages`, after the update give a short prompt for GitHub Copilot: “Copy <local path>/event-app/dist/github-pages/ into the <owner>/<repo> repository (replace index.html and clips/), commit, push and check the link.”
