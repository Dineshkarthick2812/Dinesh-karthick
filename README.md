# Dinesh Karthick D — Engineering Portfolio

Futuristic, responsive personal portfolio built with **Next.js**, **Tailwind CSS**, **Framer Motion**, **GSAP (ScrollTrigger)**, **Three.js**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Static Export

```bash
npm run build
```

This generates a static, deployment-ready bundle in `out/` (preconfigured with both `vercel.json` and `netlify.toml`).

## Customizing Placeholders

Edit `src/data/portfolioData.ts` to update:
- `PROFILE.githubUrl` — your actual GitHub profile URL
- `PROFILE.formspreeEndpoint` — optional Formspree endpoint for live form submissions (falls back to `mailto:` automatically if empty)
- `PROJECTS[].githubUrl` — repository links for each project
- `CERTIFICATES[].imageUrl` — optional path to scanned certificate images in `public/certificates/`

The official resume PDF is located at `public/Dinesh_Karthick_D_Resume.pdf`.
