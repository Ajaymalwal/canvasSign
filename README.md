# PDF Sign Tool

A lightweight web app to upload a PDF, create a signature, place it on pages, and download a signed PDF.

## Quick Start

```bash
git clone <your-repo-url>
cd Darwing-pen
npm i -g vercel
vercel dev
```

## Features

- Upload and preview multi-page PDF files.
- Create signatures in 4 modes:
	- Draw
	- Keyboard text
	- Initials
	- Image upload
- Place signatures on any page, then drag and resize them.
- Remove signature image background:
	- Primary: remove.bg (via serverless API route)
	- Automatic fallback: local client-side background removal
- Export and download the signed PDF.

## Project Structure

- `index.html` — Main frontend application.
- `api/remove-bg.js` — Serverless endpoint that calls remove.bg using `REMOVE_BG_API_KEY`.

## Tech Stack

- Frontend: vanilla HTML/CSS/JavaScript
- PDF rendering: `pdf.js`
- PDF editing/export: `pdf-lib`
- Hosting/runtime: Vercel (for `/api/remove-bg`)

## Local Development

### Option 1 (recommended): Run with Vercel dev

This enables both frontend and API routes locally.

1. Install Vercel CLI:

	 `npm i -g vercel`

2. In project folder, start dev server:

	 `vercel dev`

3. Open the local URL shown by Vercel.

4. If you want remove.bg integration locally, add env var:

	 - `REMOVE_BG_API_KEY=your_key_here`

If API key is missing or remove.bg fails, the app still falls back to local background removal.

### Option 2: Open static file directly

You can open `index.html` directly in a browser. Core signing features work, and background removal falls back locally when `/api/remove-bg` is unavailable.

## Vercel Deployment

1. Push project to GitHub (or import folder into Vercel).
2. Create a Vercel project from this repo.
3. Add environment variable in Vercel:

	 - Key: `REMOVE_BG_API_KEY`
	 - Value: your remove.bg API key

4. Redeploy the project after setting/changing env vars.

## How Background Removal Works

1. User clicks **Remove Background** in Image mode.
2. Frontend calls `/api/remove-bg`.
3. Serverless function forwards image to remove.bg using server-side env key.
4. If remove.bg fails (quota/network/error), frontend automatically switches to local fallback.
5. UI shows the last method used (`remove.bg` or `local fallback`).

## Troubleshooting

- **`Server missing REMOVE_BG_API_KEY`**
	- Add `REMOVE_BG_API_KEY` in Vercel project settings and redeploy.

- **`remove.bg` errors (quota/invalid key)**
	- Verify API key and remove.bg account quota.
	- App will still try local fallback automatically.

- **Annotation warnings in console**
	- Warnings like `AnnotationBorderStyle.setWidth` come from `pdf.js` rendering and are usually non-blocking.

## Notes

- This project is intentionally dependency-light and mostly single-file frontend for easy iteration.
- For production hardening, consider rate limiting and request size limits on `/api/remove-bg`.
