# Collect quiz responses in Google Sheets (with GitHub Pages)

The quiz page is static. Responses are sent to a **Google Apps Script** web app that appends a row to your Sheet.

## 1. Create the Sheet

1. Go to [Google Sheets](https://sheets.google.com) → **Blank spreadsheet**.
2. Name it e.g. `Electricity diagnostic quiz — responses`.

## 2. Add the Apps Script

1. In the Sheet: **Extensions → Apps Script**.
2. Delete any placeholder code.
3. Paste the contents of `Code.gs` from this folder.
4. Click **Save** (disk icon). Name the project e.g. `Electricity quiz collector`.

## 3. Deploy as a web app

1. **Deploy → New deployment**.
2. Gear icon → **Web app**.
3. Settings:
   - **Description:** e.g. `v1`
   - **Execute as:** **Me**
   - **Who has access:** **Anyone**
4. **Deploy** → authorize with your Google account (Advanced → Go to … → Allow).
5. Copy the **Web app URL**  
   (`https://script.google.com/macros/s/…/exec`).

## 4. Put the URL in the quiz

Open `index.html` and set:

```js
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/PASTE_YOUR_ID/exec";
```

Commit and push so GitHub Pages serves that file.

## 5. Host on GitHub Pages

1. Put `index.html` in a repo (e.g. `docs/quiz/index.html` or `/quiz/index.html`).
2. **Settings → Pages** → deploy from the branch/folder you use.
3. Open the public quiz URL and do a test Finish.
4. Check the Sheet: a **Responses** tab should appear with a new row.

## What you get per student

| Column | Content |
|---|---|
| timestamp, name, previousProgramme, date | Identity |
| scorePercent, correct, incorrect, idk, blank | Score summary |
| answersJson | Per-question answers |
| fullJson | Complete export (backup) |

## Notes

- Students still see their score and can download a file; upload runs automatically on Finish.
- If the script URL is empty, the quiz only offers downloads (no upload).
- After you change `Code.gs`, deploy again: **Deploy → Manage deployments → Edit → New version**.
- Keep the Sheet private to your Google account; only the web app URL is public (it can append rows — do not put secrets in the quiz page).
