# Transcript and speaker highlights

The transcript can arrive **before** the event is over (planned: the Teams meeting link is known) or **after** it (file or link). The brief (`brief.json → transcript.mode`) says which:

| mode | What to do |
|---|---|
| `scheduled` | Build the app now with `recap: {"pending": true}` and no `voices`. Then set up the automatic update: `automation.md`. |
| `have` | The transcript is attached or linked now: build the app and run the update below in the same task. |
| `later` | Build now; when the user comes back with the transcript (“update the app with the transcript”), run the update below. |
| `none` | No recap, no voices. Remove `qa` if empty. |

## The update (same project, content only, then rebuild)
1. **Get the transcript**: attached file (.vtt/.docx/.txt), or the Teams meeting (join link → meeting → transcript closest to the start). Read the meeting chat too when `brief.json → transcript.chat` is true (questions asked in writing).
2. **Timeline**: convert timestamps to local time; map each passage to an agenda slot and to the section/block it talks about.
3. **Speakers**: use the transcript labels; when a label is missing, infer from context and list it as *inferred* in your summary. Use the person ids in `people`.
4. **`recap`** (remove `pending`): `title`, `intro`, `people`, `kpis` = 3 facts (duration, audience questions, live demos…), `note` (what is still pending), `summary` (80–120 words), `learnings` (3–5), `next` (next steps, incl. unanswered questions).
5. **`voices` — speaker highlights in every section** (as in the Madrid, Milan and Ventas apps): 1–3 per section, only moments that add something the slides do not say. Each: `id`, `person`, `time` (approx.), `section`, `after` (the block id it complements; give that block an `id` if it has none), `verb` (varied: shared, explained, showed, warned…), `teaser` (≤ 14 words), `quote` (lightly edited, ≤ 45 words), `points` (2–4), `qa` (related question ids). `validate.py` warns when a section has none.
6. **`qa`**: every relevant audience question with the answer given in the room, `topic` from `qa.topics`, `who` (speaker id) and `time`. Rephrase for clarity; never invent an answer.
7. **`status`**: `{ "state": "updated", "date": "<date>" }`. Add the prompt used to `how.prompts`.
8. Translate every new text into all languages with the same ids, then `python3 build.py && python3 validate.py`. Keep the previous HTML (rename it with its date). Report the real cost with `/cost`.

Anonymise customers and attendees who are not speakers. Do not quote anything marked confidential.
