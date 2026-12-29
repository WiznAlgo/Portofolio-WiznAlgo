# WiznAlgo — Dark Systems Portfolio

Responsive portfolio website for WiznAlgo, built with Vite and vanilla JavaScript. The design uses the original WiznAlgo logo, a dark navy/cyan visual system, an orbital technology hero, and motion-led project storytelling.

## Features

- Vanta.js NET hero background with CSS fallback and reduced-motion/mobile safeguards.
- Orbiting technology/tool badges around the portrait.
- Rough Notation highlights and a lightweight Lottie orbit animation.
- Sticky navigation, mobile dropdown, EN/ID language switch, smooth scrolling, and reading progress.
- Magnetic buttons, custom cursor on pointer devices, spotlight/tilt project cards, scroll reveal, project filters, case-study dialogs, and back-to-top.
- Curated project archive with status labels and evidence-led case notes.
- Original logo stored locally at `public/wiznalgo-logo.png`.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Vite outputs the production site to `dist/`, suitable for Vercel.

## Project archive policy

The portfolio focuses on projects with a clear repository trail or owner-confirmed scope. CEIR Prime is presented as one active business case; earlier AirBot-era iterations are not separate projects. Winatra AI and the discontinued Raden Unlock project are excluded. Experimental projects and prototypes are labelled honestly; no unverified performance metrics, client testimonials, or production claims are added.

The project dossiers in `PROJECT-CASE-NOTES.md` are editorial summaries based on available repository documentation and project-owner context, not formal technical specifications or independent audits.

## Motion libraries

Three.js + Vanta.js, Rough Notation, and Lottie Web are loaded from public CDNs. The page remains usable with CSS/SVG fallbacks if these libraries fail to load. Vanta is disabled on small/touch screens and when reduced motion is requested.
