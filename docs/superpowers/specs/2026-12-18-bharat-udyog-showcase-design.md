# Bharat Udyog — Project Showcase Landing Page: Design Spec

**Date:** 2026-12-18
**Status:** Approved design, pending implementation plan

## 1. Purpose

The Bharat Udyog source repository stays private. This page gives recruiters a public link (from the resume) that shows what the project is: problem statement, solution, features, architecture, tech stack, screenshots and, later, a walkthrough video.

**Success criteria**
- A recruiter can understand the project in under 60 seconds from the hero and the first two sections.
- The page loads fast from a resume link: Lighthouse Performance ≥ 90 on mobile and total initial page weight under 1.5 MB (gallery images lazy-load).
- Search engines do not index the page.
- No private code, credentials or personal data from the source repo or screenshots is published.

## 2. Constraints and decisions

| Decision | Choice |
|---|---|
| Location | New standalone git repo at `D:\Projects\bharat-udyog-showcase`. Nothing is copied from the private `bharat-udyog` repo except curated screenshots and content. |
| Stack | Plain HTML, CSS and vanilla JS. No framework, no build step. |
| Hosting | Vercel static deployment (framework preset "Other", no build command, output directory = repo root). |
| Indexing | Blocked with `<meta name="robots" content="noindex, nofollow">` plus an `X-Robots-Tag: noindex, nofollow` header on every path, set in `vercel.json`. No `robots.txt` disallow, because it would stop crawlers from seeing the noindex. No sitemap. |
| Video | Not ready yet. A placeholder section is driven by `config.js`; setting a YouTube ID switches it to a click-to-load player. |
| Credits | Show "Winner — Smart India Hackathon 2023 & 2024". No team list and no personal role section. |
| Content source | The local `Pitch_Deck.pdf` (12 slides) and the codebase for the tech stack. |
| Branding | India Post-inspired palette and postal motifs. **No** India Post logo, national emblem or other official marks. The footer carries a non-affiliation disclaimer. |

## 3. Visual design

**Palette (CSS custom properties)**
- `--postal-red: #C8102E`: primary, buttons, accents
- `--postbox-yellow: #F2B705`: highlights, badge, timeline dots
- `--envelope: #FBF6EC`: page background
- `--paper: #FFFFFF`: cards
- `--ink: #1B2340`: body text and dark sections
- `--muted: #5B6178`: secondary text
- `--airmail-blue: #1F4E9C`: used only in the airmail-stripe divider

Contrast: body text `--ink` on `--envelope` and white text on `--postal-red` must both meet WCAG AA (4.5:1).

**Typography** (Google Fonts, `display=swap`, preconnect)
- Headings: Fraunces (600/700)
- Body and UI: Inter (400/500/600)
- Accent: Noto Sans Devanagari (600), used only for "भारत उद्योग" in the hero

**Postal motifs**
- Stamp-edge (perforated) borders on solution cards, made with a CSS radial-gradient mask
- Postmark-style circular stamps behind section numbers (inline SVG)
- An airmail red/blue diagonal-stripe divider between major sections
- A subtle paper-grain texture on the background (tiny CSS/SVG noise, not an image download)

**Motion:** light fade/slide-in on scroll via IntersectionObserver. All motion is disabled under `prefers-reduced-motion: reduce`.

**Responsive:** mobile first, with breakpoints at 640px, 960px and 1200px and a 1200px max content width.

## 4. Page structure (single page, top to bottom)

0. **Sticky nav:** the "Bharat Udyog" wordmark plus anchor links (Problem, Solution, Features, Tech, Screens, Video). It collapses to a menu button below 960px.
1. **Hero (`#top`)**
   - Title "Bharat Udyog" with the "भारत उद्योग" accent
   - Tagline: "A bridge for the Indian diaspora to access authentic Indian products — delivered through the India Post network."
   - Badge: 🏆 "Winner — Smart India Hackathon 2023 & 2024"
   - Meta line: PS SIH1757 · Ministry of Communication · Transportation & Logistics
   - Buttons: "Watch walkthrough" (→ `#video`) and "See screenshots" (→ `#screens`)
   - Visual: a collage of one phone screenshot and one web-portal screenshot in device frames
2. **Problem (`#problem`):** the 6 points from slide 3, plus 2 stat callouts:
   - "219 destinations served by DoP worldwide"
   - "~40% of sales taken by private e-commerce"
3. **Existing system and challenges (`#challenges`):** two columns, "Today" (the slide 4 pain points) vs "With Bharat Udyog" (one matching benefit each).
4. **Solution (`#solution`):** 6 stamp-edged cards, each with an icon, a name and a one-line description from slides 5–6:
   - E-Commerce Mobile App
   - Seller Web Portal
   - Post Office Web Portal
   - Postman Mobile App
   - Customs Department Web Portal
   - Super Admin Web Portal
5. **Order flow (`#flow`):** a timeline drawn from slide 7. Horizontal on desktop, vertical on mobile. Steps:
   1. Seller registers (KYC)
   2. Diaspora customer registers
   3. Product selection
   4. Payment and order
   5. Post Office receives order
   6. Local seller receives order
   7. Postmaster assigns postman
   8. Postman reaches exporter
   9. Parcel dropped to Post Office
   10. Parcel dropped to Customs
   11. Shipped internationally
6. **Key features (`#features`):** a grid of 12 from slide 8, each with an icon, a title and a short line:
   - KYC of Local Seller
   - Customs Compliance (invoice and label generation)
   - Product Management
   - Product Recommendation
   - Order Tracking
   - Product Moderation (Gemini GenAI)
   - Product Visualization (AR)
   - Customs Management
   - Demand Forecasting (LSTM)
   - Post Office Management
   - Pickup-Drop Facility
   - Personalized Chatbot
7. **Architecture (`#architecture`):** a hand-built inline SVG diagram based on slide 9.
   - **Client apps (top row):** E-commerce App, Seller Web Portal, Postmaster Web Portal, Postman App, Customs Web Portal, Super Admin Web Portal.
   - **Backend (middle row):** Node/Express API and FastAPI ML service, with MongoDB beneath them.
   - **Services and ML (side cluster):** Content-based + collaborative filtering, festival-based recommendation, LSTM demand forecasting, Gemini moderation, chatbot, AR view, Google Maps / OpenRouteService navigation, Razorpay payments, encryption.
   - On mobile the diagram scrolls horizontally inside its container.
8. **Tech stack (`#tech`):** logo chips grouped by category. Logos are monochrome-on-hover, colour by default, and stored locally as SVG/WebP.
   - **Frontend:** React, Tailwind CSS, Windmill UI, Chart.js
   - **Mobile:** Flutter, ARCore
   - **Backend:** Node.js, Express.js, FastAPI
   - **AI/ML:** Gemini, OpenAI, LLaMA, TensorFlow/Keras (LSTM)
   - **Database and storage:** MongoDB, Firebase, AWS S3
   - **APIs and SDKs:** Razorpay, Google Maps, OpenRouteService
   - **DevOps:** Vercel, Render, GitHub
9. **Screenshots (`#screens`):** a tabbed gallery with one tab per app.
   - Tabs in order: E-Commerce App, Seller Portal, Post Office Portal, Postman App, Customs Portal, Super Admin.
   - Mobile screenshots sit in a CSS phone frame and web screenshots in a CSS browser-chrome frame.
   - Each image has a caption. Clicking opens a lightbox with prev/next, Esc to close, arrow-key navigation and focus trapping.
   - Images use `loading="lazy"` with explicit `width` and `height` so the layout doesn't shift.
   - The tabs are accessible: `role="tablist"`, arrow-key switching and `aria-selected`.
10. **Walkthrough video (`#video`)**
    - When `config.videoId` is empty, show a styled "Walkthrough coming soon" card in a 16:9 frame with a postage-stamp illustration.
    - When it is set, show a YouTube thumbnail with a play button. Clicking injects a `youtube-nocookie.com` iframe with `autoplay=1`. Nothing loads before the click.
11. **Impact and USPs (`#impact`)**
    - The three USP cards from slide 11: Cost-Effective Export Solution, Government-Backed Trustworthiness, AI-Driven Personalization and Insights.
    - The impact figures: 40% export growth of MSMEs, manufacturing output up 45%, contributing to India's 9% export surge, 8% of total manufacturing output.
    - A source note crediting Outlook and YourStory.
12. **Footer**
    - "Built by Team Stealth Mode for Smart India Hackathon."
    - Links to GitHub, LinkedIn and portfolio, read from `config.js`. Any link left empty is hidden.
    - Disclaimer: "Student hackathon project. Not an official India Post / Department of Posts website and not affiliated with them."

## 5. File layout

```
bharat-udyog-showcase/
├── index.html          # all sections, semantic HTML
├── styles.css          # tokens, layout, components, motifs
├── main.js             # nav, tabs, lightbox, video loader, reveal-on-scroll
├── config.js           # window.SITE_CONFIG = { videoId, links: { github, linkedin, portfolio } }
├── data/screens.js     # window.SCREENS = { ecommerce: [{src, w, h, caption, kind:'mobile'|'web'}], ... }
├── vercel.json         # X-Robots-Tag header + cache headers for /assets
├── assets/
│   ├── screens/<app>/*.webp
│   ├── tech/*.svg|webp
│   └── og.png          # 1200x630 preview image for link unfurls (LinkedIn/WhatsApp)
├── favicon.svg         # generic postage-stamp mark, not an official logo
└── docs/superpowers/specs/
```

Each JS unit has one job:
- `config.js` and `data/screens.js` hold the data.
- `main.js` holds the behaviour, as small independent init functions: `initNav`, `initTabs`, `initLightbox`, `initVideo`, `initReveal`.
- Screenshot markup is rendered from `data/screens.js`, so adding or removing a screenshot is a data-only change.

**Without JavaScript:** the gallery shows the first tab's images statically, and every other section is plain HTML.

## 6. Screenshot pipeline

1. **Download** from the Drive folder (`1qT8r0Di2DlffxnBbrMNjPln-lFR5YBCO`) into a scratch directory outside the repo. The folder holds about 70 files across 6 sub-folders.
2. **Review each image.** Leave out any image showing:
   - KYC documents (Aadhaar, PAN or similar)
   - real phone numbers, emails or addresses
   - API keys
   - personal photos

   If an otherwise good image has a small sensitive area, blur that area instead.
3. **Pick about 6–8 per app**, chosen for variety: login, dashboard, core flow, analytics, invoice. Customs has only 2, which is fine.
4. **Convert to WebP** (quality ~80) with Python/Pillow. Mobile shots are capped at 720px wide and web shots at 1600px wide. Record the final width and height in `data/screens.js`.
5. **Write a short, recruiter-readable caption** for each image, e.g. "Postmaster assigns a postman to a pickup".

## 7. Metadata and sharing

- `<title>`: "Bharat Udyog — SIH Winning Project"
- Meta description, `theme-color: #C8102E`, and Open Graph/Twitter tags with `og.png`. These control the link preview card and don't affect indexing.
- No analytics by default.

## 8. Error handling and edge cases

- **Image fails to load:** the frame keeps its size via `width`/`height`, and the alt text describes the screen.
- **Video ID missing or invalid:** the placeholder shows. If the YouTube thumbnail fails to load, fall back to a CSS-drawn poster.
- **Long tab list on narrow screens:** the tab bar scrolls horizontally with scroll-snap.
- **Wide architecture SVG on mobile:** the container scrolls horizontally with a visible scroll hint.

## 9. Verification

- Open locally (any static server) and check every section at 375px, 768px and 1440px widths.
- Keyboard-only pass: nav, tabs, lightbox (Esc, arrows, focus return) and the video play button.
- Lighthouse (mobile): Performance ≥ 90 and Accessibility ≥ 95.
- After deploying to Vercel:
  - `curl -I <url>` shows `x-robots-tag: noindex, nofollow`.
  - View source shows the robots meta tag.
- Manually re-check that no published screenshot contains personal data.

## 10. Out of scope

- Multi-page routing, a CMS, i18n, a dark-mode toggle, a contact form, analytics.
- Anything from the private repo's source code.
- Recording the walkthrough video (the user will provide it later).
