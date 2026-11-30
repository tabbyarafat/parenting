# শৈশব ও সিদ্ধান্ত — Parenting Research Case File

A responsive, single-page static website in Bangla, built with plain HTML, CSS and JavaScript.

## Files

- `index.html` — all report content and page structure
- `styles.css` — responsive layout, typography, illustrations styling, motion and print styles
- `script.js` — mobile navigation, reading progress, scroll reveals, animated counters, country filter and checklist progress
- Current illustrations are inline SVG, so no separate image downloads or asset folder are required.

## Run locally

Open `index.html` in a modern browser. For a local server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. Your public URL will appear in the Pages section.

No Node.js, build step, framework, or backend is required.

## Notes

- Google Fonts are loaded from Google Fonts; system fallbacks are included.
- The illustrations are vector SVGs embedded in the HTML and remain crisp on mobile and desktop.
- The Print / PDF button uses the browser's print dialog.
- Research statistics are tied to their cited samples. The Bangladesh MICS 2025 figure of 85.7% measures violent discipline among children aged 1–14 in the previous month; it is not a measure of authoritarian parenting or forced career choice.
- This is a secondary-research educational resource, not a clinical assessment.
