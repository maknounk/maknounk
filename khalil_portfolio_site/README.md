
# Khalil Maknoun — Portfolio (Starter)

This ZIP contains a ready React + Vite single-page portfolio scaffold and a Node script to fetch your Behance projects.

## What's included
- `src/App.jsx` — Main React component (Tailwind classes used; you can use plain CSS if you prefer).
- `public/index.html` — Simple HTML file.
- `scripts/fetch_behance_projects.js` — Node script to fetch all projects from your Behance profile and generate `dist/projects.json`.
- `README.md` — This file.

## Quick start (recommended)
1. Extract the ZIP.
2. `cd` into the folder.
3. Install dependencies: `npm install`
4. Start dev server: `npm run dev`
5. Run the fetch script to create `dist/projects.json`: `node scripts/fetch_behance_projects.js`
6. Copy `dist/projects.json` to `public/projects.json` so the app can load it at runtime.
7. Open `http://localhost:5173` (or the port Vite shows).

## Notes
- By default the app links images to Behance-hosted images. If you want images downloaded locally and optimized, run the extra image-download step in the script (comment included).
- If you want Arabic + RTL support, I can add that in the next iteration.

If you want, I can now run the fetch script and populate `projects.json` for you and include it in the ZIP. Reply **Yes, include projects** to have me fetch them now.
