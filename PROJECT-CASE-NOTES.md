# WiznAlgo — Project Case Notes

> Editorial project notes generated from the repositories available during the portfolio audit and context supplied by the owner. These notes are not original project specifications, client testimonials, or independent production audits. Illustrative cards in the website are not product screenshots.

## 01 — CEIR Prime

**Type:** Business / Service Operations  
**Status:** Active business

### Overview
CEIR Prime is presented as a real service business that connects customer-facing operations with a web panel and WhatsApp bot services. The public portfolio combines the related CEIR Prime panel and bot work into one evolving business case rather than counting older AirBot versions as separate projects.

### Implementation notes
The accessible panel source describes a React/Vite frontend and an Express backend. The backend verifies a user through the selected bot, maintains an HTTP-only session, proxies requests to the bot services, and filters shared operational data on the server so a signed-in user sees only their own records. The owner's project context adds the broader CEIR service workflow and ongoing operation.

### High-level flow
Customer / operator → Panel sign-in → Session + API proxy → CEIR / bot services

### Evidence reviewed
Private CEIR Prime and bot repositories were inspected through the connected GitHub account. Their README files document the dashboard, authentication flow, command console, history and balance views, plus server-side account scoping. The owner confirms the business is currently running.

### Scope and limitations
The source repositories are private, so no public source link is displayed. Earlier AirBot panel and bot iterations are treated as legacy evolution of this same system, not additional projects. No customer counts, revenue, uptime, or performance figures are claimed.

### Technologies
React, Vite, TypeScript, Node.js, Express, REST APIs, HTTP-only session, Vercel / VPS

### Links
- [GitHub profile](https://github.com/WiznAlgo)

## 02 — PIK-R CERIA DENSATGA

**Type:** School / Community Platform  
**Status:** Deployed website

### Overview
PIK-R CERIA DENSATGA is a school peer-counselling initiative. Its website provides a public entry point for students to learn about the service, understand the counselling flow, explore counsellor profiles, and access learning modules.

### Implementation notes
The latest repository uses Next.js 14 App Router, TypeScript, and Tailwind CSS. The source includes structured site data, counsellor profiles, counselling steps, module links, and the Tanya CERIA section. The owner supplied the live deployment URL and identified this repository as the latest source.

### High-level flow
Student visits site → Explore counsellors → Choose contact route → Read learning modules

### Evidence reviewed
Checked the latest PIK-R-CERIA-DENSATGA README, package.json, and src/lib/site-data.ts. The live website URL was supplied directly by the owner.

### Scope and limitations
This is a school/community project, not a commercial counselling product. The site content and privacy claims belong to the organisation and should be maintained by its authorised team.

### Technologies
Next.js 14, TypeScript, Tailwind CSS, React, Lucide, Vercel

### Links
- [Live website](https://pik-r-ceria-densatga.vercel.app/)
- [Source repository](https://github.com/WiznAlgo/PIK-R-CERIA-DENSATGA)

## 03 — Batik Srigaya

**Type:** Real Business Website  
**Status:** Built for a real business

### Overview
Batik Srigaya is a website built for a real batik business. The goal is to present the brand and its collections with a more curated, editorial experience rather than a generic product listing.

### Implementation notes
The source is a React and Vite application styled with Tailwind CSS. It includes separate Story, Lookbook, Collections, Process, and Contact pages. The repository also documents an Express API for a simple inquiry flow that stores submissions in a JSON data file.

### High-level flow
Discover the brand → Browse lookbook → Explore collections → Send an inquiry

### Evidence reviewed
Checked README.md, package.json, and src/App.jsx in the public Batik.Srigaya repository. The owner confirms this was created for a real business.

### Scope and limitations
A public production URL was not supplied, so the portfolio links to source only. No sales lift, conversion rate, or client testimonial is claimed.

### Technologies
React, Vite, Tailwind CSS 4, Express, React Router, Motion

### Links
- [Source repository](https://github.com/WiznAlgo/Batik.Srigaya)

## 04 — Snack Fibonacci

**Type:** First Website / School Business  
**Status:** Deployed learning project

### Overview
Snack Fibonacci began as a school assignment to sell snacks. The owner expanded the task into a real website and deployed it, making it the first website project in this portfolio journey.

### Implementation notes
The site presents the snack brand, product variants, visual gallery, brand story, and WhatsApp pre-order calls to action. The repository uses React 19, TypeScript, Vite, Tailwind CSS 4, and Motion.

### High-level flow
School business brief → Create brand page → Show product variants → WhatsApp pre-order

### Evidence reviewed
Checked the public README.md, package.json, and src/App.tsx. The owner confirms this was their first website and that it was deployed through Vercel.

### Scope and limitations
A live deployment URL was not supplied. The portfolio therefore links to source, and does not imply that the school snack business is still operating.

### Technologies
React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Vercel

### Links
- [Source repository](https://github.com/WiznAlgo/Snack-Fibonacci)

## 05 — WiznMusic

**Type:** Android / Music Player  
**Status:** Android application project

### Overview
WiznMusic is an Android music-player project exploring a richer listening experience with integrated music sources, lyrics, metadata, and playback features. The owner's description identifies third-party API-based access associated with YouTube Music; repository modules also show Innertube and NewPipeExtractor integrations.

### Implementation notes
The repository describes an Android application built with Kotlin, Jetpack Compose, and AndroidX Media3. It is organised into modules for music-source extraction and services such as lyrics and metadata. The architecture blueprint documents the app modules and audio/media stack.

### High-level flow
Search / select track → Resolve source metadata → Media3 playback → Lyrics + player UI

### Evidence reviewed
Checked README.md, BASE.MD, settings.gradle.kts, and app/build.gradle.kts in the public WiznMusic repository.

### Scope and limitations
This is described as a project, not represented as an officially distributed music service. External provider terms, availability, and content rights remain applicable; the portfolio does not claim ownership of third-party catalogues.

### Technologies
Kotlin, Jetpack Compose, AndroidX Media3, Innertube, NewPipeExtractor, Room, OkHttp

### Links
- [Source repository](https://github.com/WiznAlgo/WiznMusic)

## 06 — WislafaAI

**Type:** Android / On-device AI  
**Status:** Experimental Android app

### Overview
WislafaAI is a separate Android experiment focused on local LLM chat and private, offline knowledge. This separate codebase remains in the selected archive because it is a distinct local-AI experiment.

### Implementation notes
The README documents a Kotlin Android app with Chat, Knowledge, and Model areas. It supports downloading a small Qwen2.5 model or installing a model file, stores knowledge entries in SQLite, and describes on-device screen capture/OCR. Chat and saved knowledge are designed to work offline after model setup.

### High-level flow
Install local model → Capture / add knowledge → Store in SQLite → Ask local assistant

### Evidence reviewed
Checked README.md, MainActivity.kt, and Gradle files in the public WislafaAI repository.

### Scope and limitations
Experimental Android application; not presented as a released commercial product.

### Technologies
Kotlin, Android, Qwen2.5 0.5B, SQLite, On-device OCR, Local LLM

### Links
- [Source repository](https://github.com/WiznAlgo/WislafaAI)

## 07 — NadaFlap

**Type:** Android / Audio Interaction  
**Status:** Experimental APK project

### Overview
NadaFlap is a singing-practice game concept inspired by side-scrolling rhythm games. Instead of controlling the character only with taps, the player follows a reference melody and uses pitch accuracy to guide gameplay.

### Implementation notes
The project README describes reference-audio upload/recording, melody extraction, microphone recording, pitch-guided gameplay, instrumental backing, and optional post-game pitch correction. A Capacitor Android packaging setup and GitHub Actions APK workflow are documented.

### High-level flow
Load reference audio → Extract melody → Sing / detect pitch → Review recorded result

### Evidence reviewed
Checked README.md, package.json, and capacitor.config.json in the public nadaflap-by-WiznAlgo repository.

### Scope and limitations
Experimental project. The repository documents its intended APK build flow; this portfolio does not claim a store release or measured pitch-detection accuracy.

### Technologies
Capacitor, Android, Audio processing, Pitch detection, PSOLA, GitHub Actions

### Links
- [Source repository](https://github.com/WiznAlgo/nadaflap-by-WiznAlgo)

## 08 — repo.sh — GitHub Repo Manager

**Type:** Developer Tool / Web  
**Status:** Functional web tool

### Overview
repo.sh is a browser-based utility for managing GitHub repositories. It explores how routine repository tasks can be grouped into a straightforward interface.

### Implementation notes
The README describes a static HTML/CSS/JavaScript application that uses the GitHub REST and Git Data APIs. Features include repository creation, rename/delete, folder-tree navigation, file editing, multi-file upload, ZIP extraction, bulk deletion, and local activity logging.

### High-level flow
User supplies own token → Browse repository tree → Edit / upload files → Commit changes to GitHub

### Evidence reviewed
Checked README.md and index.html in the public Wizn-auto-repo-git repository.

### Scope and limitations
The README explicitly notes that the personal access token is handled in the user's browser storage. Users should use the least-privileged token possible and avoid shared devices. This is a utility prototype, not an official GitHub product.

### Technologies
HTML, CSS, JavaScript, GitHub REST API, Git Data API, ZIP handling

### Links
- [Source repository](https://github.com/WiznAlgo/Wizn-auto-repo-git)

## 09 — WiznAlgo Market Analysis

**Type:** Frontend / Data Visualization  
**Status:** Frontend prototype · sample data

### Overview
WiznAlgo Market Analysis is a product-interface exploration for viewing market data, technical context, and analysis workflows across crypto, forex, indices, and commodities.

### Implementation notes
The public source is a Next.js 16 and React 19 frontend with dashboard, prediction, signal, and pair-analysis routes. The checked market-data module generates sample OHLC candle data; backend feeds and advanced AI/ML components are described as planned, not demonstrated as live services.

### High-level flow
Select a market pair → View sample chart → Explore analysis panels → Review strategy concepts

### Evidence reviewed
Checked repository README.md, package.json, and src/lib/market-data.ts.

### Scope and limitations
Frontend prototype only. Market candles are generated sample data; no live broker feed, production prediction engine, or trading recommendation is claimed.

### Technologies
Next.js 16, React 19, TypeScript, Tailwind CSS 4, Zustand, Lightweight Charts

### Links
- [Source repository](https://github.com/WiznAlgo/WiznAlgo)

## 10 — Suku Tengger — Penjaga Bromo

**Type:** Editorial / Cultural Website  
**Status:** Static website project

### Overview
Suku Tengger — Penjaga Bromo is a cultural editorial website created to present a topic through a deliberate visual mood and narrative layout.

### Implementation notes
The repository contains a standalone HTML page with custom CSS, navigation, responsive layout, typography, and an earth-and-gold colour palette. Its design uses a dark background and editorial sections to keep the story central.

### High-level flow
Choose story theme → Build visual identity → Structure page sections → Publish static page

### Evidence reviewed
Checked index.html, README.md, and vercel.json in the public Tengger repository.

### Scope and limitations
A static presentation website, not an official cultural archive or a researched publication. Content accuracy should be checked by a subject-matter reviewer before broader public use.

### Technologies
HTML, CSS, JavaScript, Responsive design, Vercel

### Links
- [Source repository](https://github.com/WiznAlgo/Tengger)

## 11 — WhatsApp AI Assistant

**Type:** Private Prototype / AI Integration  
**Status:** Private experimental prototype

### Overview
A private experimental WhatsApp AI assistant prototype combining a chat assistant backend with a small browser-based connection panel.

### Implementation notes
The private source repository includes a TypeScript/Express server, Baileys connection management, QR status generation, a React/Vite panel, and Google Gemini integration. Only implementation-level information relevant to the project is summarised here.

### High-level flow
Open connection panel → Pair WhatsApp session → Server receives messages → AI service drafts response

### Evidence reviewed
The private Fay-bot repository was inspected through the connected GitHub account, including README.md, package.json, server.ts, and src/App.tsx.

### Scope and limitations
Private experimental prototype. Source links and personal prompt material are intentionally excluded. It is not represented as a production-grade support service.

### Technologies
Node.js, TypeScript, Express, Baileys, Google Gemini, React / Vite

### Links
- Private source; not linked publicly.



## 12 — Swing Breakout V2.0

**Type:** TradingView / Technical Analysis Tool  
**Status:** Public TradingView script

### Overview
Swing Breakout V2.0 is a custom TradingView indicator previously featured in the older WiznAlgo portfolio. It represents an earlier strand of the owner's work exploring swing structure and breakout areas.

### Implementation notes
The legacy portfolio identifies it as a custom indicator for swing-structure mapping and breakout-area confirmation. The older page links to a public TradingView script and a separate indicator-service page.

### High-level flow
Review swing structure → Identify potential breakout area → Use chart overlay as an analysis aid → Apply independent risk review

### Evidence reviewed
Checked the legacy `Portofolio-WiznAlgo` README and `src/App.jsx`, which link to the published Swing Breakout V2.0 TradingView script.

### Scope and limitations
This is a chart-analysis aid, not a trading signal guarantee. No backtest results, win rate, accuracy, profitability, or current maintenance status are claimed. Trading decisions require independent validation and risk controls.

### Technologies
Pine Script, TradingView, Market Structure, Breakout Analysis

### Links
- [Open TradingView script](https://www.tradingview.com/script/kiyXAEYU-Swing-Breakout-V2-0/)
- [Indicator service page](https://lynk.id/mazalgo)
