# Fusion Financials Academy

A self-contained course on Oracle Fusion Cloud Financials (functional: process and configuration), checked against Oracle Help Center release **26D**.

Plain HTML, CSS and JavaScript with no build step and no dependencies. Progress is saved in the browser (localStorage).

## Run it locally

```bash
cd academy/site
python3 -m http.server 8000     # or: npx serve .
```
Open http://localhost:8000. (Opening `index.html` straight from disk also works in most browsers; a local server is more reliable.)

## Deploy

- **claude.ai artifact:** publish the files in `site/` as one multi-file artifact.
- **GitHub Pages:** Settings → Pages → deploy from a branch, or use an Actions workflow that uploads `academy/site` as the Pages artifact. Routing uses `#/` URLs, so no server rewrites are needed.
- **Vercel / Netlify:** set the output (publish) directory to `academy/site` with no build command.

## Repository layout

| Path | What |
|---|---|
| `site/` | the course (index.html, app.js, content/) |
| `CONTENT_GUIDE.md` | content schema, accuracy rules, teaching style, sample companies |
| `VERIFICATION.md` | unverified items, ambiguous docs, source access issues, fact-check results |
| `docs/GL_TOPIC_MAP.md` | approved GL topic map |
| `sources/fetch.sh` | downloads the Oracle PDFs (not committed) and extracts text to `sources/txt/` |
| `sources/*.links.tsv` | section title → Oracle HTML URL for each book |
| `sources/index.json` | topic → book, section and URL |
| `sources/whatsnew/GL_FEATURES.md` | GL features from What's New 26A–27A |
