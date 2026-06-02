# Sai Jeevanand K S — Portfolio

A dark, terminal-inspired personal portfolio built with **React + Vite**.

## Tech stack

- **React 18** + **Vite 5** for the build/dev experience
- **Plain CSS** (per-component CSS files) — no UI framework, easy to tweak
- **Google Fonts** — Inter (UI) + JetBrains Mono / Fira Code (code blocks)

## Sections

1. Hero — animated typing role + CTAs
2. About — bio + Python `Developer` class code block
3. Skills — grid of skill cards
4. Projects — project cards (fill in your real projects)
5. Certificates — certification cards
6. Education — timeline
7. Contact — GitHub, LinkedIn, email, phone

## Run locally

```bash
npm install
npm run dev
```

The dev server starts at <http://localhost:5173>.

## Customising

All content lives in a single file: [src/data/portfolio.js](src/data/portfolio.js).
Edit your name, role, projects, education, and social links there.

## Build for production

```bash
npm run build
npm run preview   # serve the built files locally
```
