# Automatic transcript update (mode `scheduled`)

1. After the first build is approved, create a **one-time scheduled task** in Cowork at `brief.json → transcript.runAt` (meeting end + delay, organiser's time zone). Tell the user the date and time.
2. The scheduled prompt must be self-contained: the Teams meeting link, where the project folder is (the OneDrive Cowork folder of this task), the languages, “follow references/transcript.md → The update”, the checks (`validate.py`), and who receives the result by email (`brief.json → event.contact`).
3. If the transcript is not ready, retry once one hour later; then email the organiser with the instructions to run it by hand (“update the app with the transcript”) and stop.
4. Requirements to tell the user: transcription must be **on** in the Teams meeting, and the person who schedules the task needs access to the transcript (organiser or attendee).
5. Cost: setting it up is small; the run itself ≈ 500–700 credits on the day (estimate; Auto – High recommended).
