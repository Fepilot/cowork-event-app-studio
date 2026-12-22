# Videos

Videos make the sections come alive (pop-up player with a short description, as in the Ventas app). Where to do it depends on how many there are and where they live (`brief.json → videos.mode`):

| mode | Where | What |
|---|---|---|
| `none` | — | No video blocks. |
| `cowork` — a few (≤ 6), embedded in the deck or in OneDrive/SharePoint | **Here in Cowork** | Extract/download them, trim with ffmpeg (≤ 90 s, H.264, 720p, `-movflags +faststart`), save as `assets/video/<key>.mp4`, poster `assets/img/poster_<key>.jpg`, add `config.videos.<key>.duration`, and a `video` / `videos` block with a 1–2 sentence description in every language. |
| `github-copilot` — many videos, or large files on the computer | **GitHub Copilot** (app or CLI) on the computer | Cowork cannot upload many / large local videos. Build the app here first **without** those videos (leave the `videos` blocks with `TO FILL`), deliver the project folder, and give the user the prompt below. |

## Prompt for GitHub Copilot (give it to the user, filled in)

If `brief.json → share.mode` is `pages`, do not give this prompt: give the combined one in `references/publish.md` (videos + publishing in one go).

```
Open the event app project at <path of the project folder synced from OneDrive>.
Add the videos in <local folder with the videos> to the app:
- For each video, decide the section/block it belongs to from its file name and content.
- Trim to the relevant part (≤ 90 s), H.264 720p, -movflags +faststart → assets/video/<key>.mp4; poster → assets/img/poster_<key>.jpg.
- Fill the "videos"/"video" blocks in every content/<lang>.json (title + 1–2 sentence description, same structure in all languages) and config.json → videos.<key>.duration.
- Do not edit template/. Run: python build.py && python validate.py and fix every error.
- If the single file is over 25 MB, also publish dist/github-pages/ (clips as separate files) to GitHub Pages.
```

The videos open in a pop-up with their description; the downloadable single HTML embeds them (watch the 25 MB limit).
