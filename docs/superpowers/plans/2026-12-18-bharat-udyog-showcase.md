# Bharat Udyog Showcase Implementation Plan

> Executed inline in the authoring session (user asked to build immediately). Steps use checkbox syntax.

**Goal:** A static, responsive, non-indexed single-page showcase of Bharat Udyog, deployable to Vercel.

**Architecture:** The page is plain HTML/CSS/JS.
- Data lives in `config.js` (video ID, footer links) and `data/screens.js` (gallery).
- Behaviour lives in `main.js`, split into small init functions.
- Images are WebP files under `assets/`.

**Tech Stack:** HTML5, CSS custom properties, vanilla ES2017 JS, Python/Pillow (offline image conversion only), Vercel static hosting.

## Global Constraints
- No build step; repo root is the deploy output.
- `noindex, nofollow` set via the robots meta tag and the `X-Robots-Tag` header; no robots.txt disallow.
- No India Post logo or national emblem; the footer carries a non-affiliation disclaimer.
- Palette: red `#C8102E`, yellow `#F2B705`, envelope `#FBF6EC`, ink `#1B2340`, muted `#5B6178`, airmail blue `#1F4E9C`.
- Fonts: Fraunces (headings), Inter (body), Noto Sans Devanagari (accent only).
- Breakpoints: 640 / 960 / 1200px; mobile first; all motion off under `prefers-reduced-motion`.
- No screenshot with personal data (KYC documents, phone numbers, emails, addresses) is published.

---

### Task 1: Screenshot assets
**Files:** `assets/screens/<app>/*.webp`, `data/screens.js`
- [ ] Download all Drive images into the scratchpad (not the repo).
- [ ] Review each image visually; reject or blur any personal data.
- [ ] Select up to 8 per app; convert to WebP q80. Mobile images get max width 720, web images max width 1600.
- [ ] Generate `data/screens.js`: `window.SCREENS = [{ id, label, kind:'mobile'|'web', items:[{src,w,h,caption}] }]`.

### Task 2: Tech logos
**Files:** `assets/tech/*`
- [ ] Use logos extracted from deck slide 10 (WebP, transparent), plus simple inline-SVG or text chips for logos not in the deck (React, Flutter, Tailwind, Node.js, Firebase, AWS S3, TensorFlow).

### Task 3: Page markup and styles
**Files:** `index.html`, `styles.css`
- [ ] Build all sections from spec §4 (nav, hero, problem, challenges, solution, flow, features, architecture SVG, tech, screens, video, impact, footer).
- [ ] Apply styles from spec §3 (tokens, motifs, responsive grids).

### Task 4: Behaviour
**Files:** `main.js`, `config.js`
- `config.js` sets `window.SITE_CONFIG = { videoId:'', links:{github:'',linkedin:'',portfolio:''} }`.
- `main.js` exposes `initNav()`, `initGallery()` (tabs + render), `initLightbox()`, `initVideo()`, `initLinks()` and `initReveal()`.

### Task 5: Deploy config and meta
**Files:** `vercel.json`, `favicon.svg`, `assets/og.png`
- [ ] Add the `X-Robots-Tag` header on `/(.*)` and a long cache on `/assets/(.*)`.
- [ ] Generate a 1200×630 OG image with Pillow.

### Task 6: Verification
- [ ] Serve locally; check the page at 375, 768 and 1440px widths.
- [ ] Check the keyboard path through tabs, lightbox and video, and confirm no console errors.
- [ ] Commit.
