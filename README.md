# Dinesh Karthick D — Engineering Portfolio

Clean, Prime Video–inspired personal portfolio built with **Next.js**, **Tailwind CSS**, **Framer Motion**, **Three.js**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Free Deployment Options

### 1. GitHub Pages (Automatic via GitHub Actions)
This repository includes `.github/workflows/deploy.yml`:
1. Push your code to `main` on GitHub (`Dineshkarthick2812/Dinesh-karthick`).
2. In GitHub: **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. Your live site will publish to `https://dineshkarthick2812.github.io/Dinesh-karthick/`.

### 2. Netlify (Drag & Drop or Git Connect)
- Connect the GitHub repo in Netlify (preconfigured via `netlify.toml`: build `npm run build`, publish `out`), **or**
- Run `npm run build` locally and drag-and-drop the `out/` folder at [app.netlify.com/drop](https://app.netlify.com/drop).

### 3. Vercel
- Import `Dineshkarthick2812/Dinesh-karthick` at [vercel.com/new](https://vercel.com/new) (preconfigured via `vercel.json`).

## Customizing Content

Edit `src/data/portfolioData.ts` to update:
- `PROFILE.githubUrl` and `PROJECTS[].githubUrl`
- `PROFILE.formspreeEndpoint` — optional Formspree endpoint for live form submissions (falls back to `mailto:` automatically if empty)
- `CERTIFICATES[].imageUrl` — optional path to scanned certificate images in `public/certificates/`

The official resume PDF is located at `public/Dinesh_Karthick_D_Resume.pdf`.
