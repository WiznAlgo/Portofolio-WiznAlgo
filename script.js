(() => {
  const root = document.documentElement;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // This edition intentionally uses the legacy dark brand palette by default.
  const languageToggle = document.getElementById('languageToggle');
  let language = 'en';
  languageToggle?.addEventListener('click', () => {
    language = language === 'en' ? 'id' : 'en';
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en][data-id]').forEach((el) => {
      const value = el.dataset[language];
      if (value == null) return;
      // These copy fields intentionally allow only the authored inline emphasis markup.
      el.innerHTML = value;
    });
    languageToggle.innerHTML = language === 'en' ? 'EN <span>/</span> ID' : 'ID <span>/</span> EN';
  });

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = nav?.classList.toggle('open') ?? false;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  const filterButtons = document.querySelectorAll('.filter-button');
  const cards = document.querySelectorAll('.work-card, .featured-project');
  filterButtons.forEach((button) => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle('is-active', b === button));
    cards.forEach((card) => {
      const categories = (card.dataset.category || '').split(' ');
      const show = filter === 'all' || categories.includes(filter);
      card.classList.toggle('is-hidden', !show);
    });
  }));

  const progress = document.getElementById('readingProgress');
  const backTop = document.getElementById('backTop');
  const updateScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${amount}%`;
    backTop?.classList.toggle('visible', window.scrollY > 520);
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

  // Scroll reveal for project cards and all major content sections.
  const revealItems = document.querySelectorAll('.reveal, .scroll-reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((el, i) => {
      if (el.matches('.work-card')) el.style.transitionDelay = `${(i % 3) * 70}ms`;
      observer.observe(el);
    });
  } else revealItems.forEach((el) => el.classList.add('is-visible'));

  // Sticky header: compact the navigation after the first scroll movement.
  const header = document.querySelector('.site-header');
  const syncHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 28);
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Accessible dropdown menu; closes on outside click, Escape, or navigation.
  const dropdownToggle = document.getElementById('dropdownToggle');
  const dropdownMenu = document.getElementById('navDropdownMenu');
  const setDropdown = (open) => {
    if (!dropdownToggle || !dropdownMenu) return;
    dropdownToggle.setAttribute('aria-expanded', String(open));
    dropdownMenu.hidden = !open;
  };
  dropdownToggle?.addEventListener('click', (event) => {
    event.stopPropagation();
    setDropdown(dropdownToggle.getAttribute('aria-expanded') !== 'true');
  });
  dropdownMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDropdown(false)));
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-dropdown')) setDropdown(false);
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setDropdown(false); });

  // Magnetic button response. Motion is intentionally small, and disabled for touch/reduced motion.
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.magnetic').forEach((element) => {
      element.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const rect = element.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const strength = element.classList.contains('button') ? 0.16 : 0.12;
        element.classList.add('is-magnetic');
        element.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
      });
      element.addEventListener('pointerleave', () => {
        element.style.transform = '';
        element.classList.remove('is-magnetic');
      });
    });
  }

  // Spotlight cards and restrained 3D tilt on desktop pointers.
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
      if (!finePointer || reduceMotion || !card.classList.contains('tilt-card')) return;
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${(-y * 3.2).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(x * 3.8).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });

  // Custom cursor for mouse/trackpad only. Never replaces keyboard focus outlines.
  const customCursor = document.getElementById('customCursor');
  if (customCursor && finePointer && !reduceMotion) {
    let cursorX = 0, cursorY = 0, raf = 0;
    const paintCursor = () => {
      customCursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      raf = 0;
    };
    document.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      cursorX = event.clientX; cursorY = event.clientY;
      customCursor.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(paintCursor);
      const target = event.target;
      customCursor.classList.toggle('is-hover', Boolean(target.closest('a,button,summary,.work-card,.filter-button')));
    }, { passive: true });
    document.addEventListener('pointerleave', () => customCursor.classList.remove('is-visible'));
    document.addEventListener('pointerdown', () => customCursor.classList.add('is-clicking'));
    document.addEventListener('pointerup', () => customCursor.classList.remove('is-clicking'));
  }

  // Project dossiers: editorial documentation synthesized from repository evidence and owner context.
  const caseNotes = {"ceir-prime": {"context": "CEIR Prime is presented as a real service business that connects customer-facing operations with a web panel and WhatsApp bot services. The public portfolio combines the related CEIR Prime panel and bot work into one evolving business case rather than counting older AirBot versions as separate projects.", "build": "The accessible panel source describes a React/Vite frontend and an Express backend. The backend verifies a user through the selected bot, maintains an HTTP-only session, proxies requests to the bot services, and filters shared operational data on the server so a signed-in user sees only their own records. The owner's project context adds the broader CEIR service workflow and ongoing operation.", "flow": ["Customer / operator", "Panel sign-in", "Session + API proxy", "CEIR / bot services"], "evidence": "Private CEIR Prime and bot repositories were inspected through the connected GitHub account. Their README files document the dashboard, authentication flow, command console, history and balance views, plus server-side account scoping. The owner confirms the business is currently running.", "limitations": "The source repositories are private, so no public source link is displayed. Earlier AirBot panel and bot iterations are treated as legacy evolution of this same system, not additional projects. No customer counts, revenue, uptime, or performance figures are claimed.", "tech": ["React", "Vite", "TypeScript", "Node.js", "Express", "REST APIs", "HTTP-only session", "Vercel / VPS"], "links": [["GitHub profile", "https://github.com/WiznAlgo"]]}, "pik-r": {"context": "PIK-R CERIA DENSATGA is a school peer-counselling initiative. Its website provides a public entry point for students to learn about the service, understand the counselling flow, explore counsellor profiles, and access learning modules.", "build": "The latest repository uses Next.js 14 App Router, TypeScript, and Tailwind CSS. The source includes structured site data, counsellor profiles, counselling steps, module links, and the Tanya CERIA section. The owner supplied the live deployment URL and identified this repository as the latest source.", "flow": ["Student visits site", "Explore counsellors", "Choose contact route", "Read learning modules"], "evidence": "Checked the latest PIK-R-CERIA-DENSATGA README, package.json, and src/lib/site-data.ts. The live website URL was supplied directly by the owner.", "limitations": "This is a school/community project, not a commercial counselling product. The site content and privacy claims belong to the organisation and should be maintained by its authorised team.", "tech": ["Next.js 14", "TypeScript", "Tailwind CSS", "React", "Lucide", "Vercel"], "links": [["Live website", "https://pik-r-ceria-densatga.vercel.app/"], ["Source repository", "https://github.com/WiznAlgo/PIK-R-CERIA-DENSATGA"]]}, "batik-srigaya": {"context": "Batik Srigaya is a website built for a real batik business. The goal is to present the brand and its collections with a more curated, editorial experience rather than a generic product listing.", "build": "The source is a React and Vite application styled with Tailwind CSS. It includes separate Story, Lookbook, Collections, Process, and Contact pages. The repository also documents an Express API for a simple inquiry flow that stores submissions in a JSON data file.", "flow": ["Discover the brand", "Browse lookbook", "Explore collections", "Send an inquiry"], "evidence": "Checked README.md, package.json, and src/App.jsx in the public Batik.Srigaya repository. The owner confirms this was created for a real business.", "limitations": "A public production URL was not supplied, so the portfolio links to source only. No sales lift, conversion rate, or client testimonial is claimed.", "tech": ["React", "Vite", "Tailwind CSS 4", "Express", "React Router", "Motion"], "links": [["Source repository", "https://github.com/WiznAlgo/Batik.Srigaya"]]}, "snack-fibonacci": {"context": "Snack Fibonacci began as a school assignment to sell snacks. The owner expanded the task into a real website and deployed it, making it the first website project in this portfolio journey.", "build": "The site presents the snack brand, product variants, visual gallery, brand story, and WhatsApp pre-order calls to action. The repository uses React 19, TypeScript, Vite, Tailwind CSS 4, and Motion.", "flow": ["School business brief", "Create brand page", "Show product variants", "WhatsApp pre-order"], "evidence": "Checked the public README.md, package.json, and src/App.tsx. The owner confirms this was their first website and that it was deployed through Vercel.", "limitations": "A live deployment URL was not supplied. The portfolio therefore links to source, and does not imply that the school snack business is still operating.", "tech": ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Motion", "Vercel"], "links": [["Source repository", "https://github.com/WiznAlgo/Snack-Fibonacci"]]}, "wiznmusic": {"context": "WiznMusic is an Android music-player project exploring a richer listening experience with integrated music sources, lyrics, metadata, and playback features. The owner's description identifies third-party API-based access associated with YouTube Music; repository modules also show Innertube and NewPipeExtractor integrations.", "build": "The repository describes an Android application built with Kotlin, Jetpack Compose, and AndroidX Media3. It is organised into modules for music-source extraction and services such as lyrics and metadata. The architecture blueprint documents the app modules and audio/media stack.", "flow": ["Search / select track", "Resolve source metadata", "Media3 playback", "Lyrics + player UI"], "evidence": "Checked README.md, BASE.MD, settings.gradle.kts, and app/build.gradle.kts in the public WiznMusic repository.", "limitations": "This is described as a project, not represented as an officially distributed music service. External provider terms, availability, and content rights remain applicable; the portfolio does not claim ownership of third-party catalogues.", "tech": ["Kotlin", "Jetpack Compose", "AndroidX Media3", "Innertube", "NewPipeExtractor", "Room", "OkHttp"], "links": [["Source repository", "https://github.com/WiznAlgo/WiznMusic"]]}, "wislafa-ai": {"context": "WislafaAI is a separate Android experiment focused on local LLM chat and private, offline knowledge. This separate codebase remains in the selected archive because it is a distinct local-AI experiment.", "build": "The README documents a Kotlin Android app with Chat, Knowledge, and Model areas. It supports downloading a small Qwen2.5 model or installing a model file, stores knowledge entries in SQLite, and describes on-device screen capture/OCR. Chat and saved knowledge are designed to work offline after model setup.", "flow": ["Install local model", "Capture / add knowledge", "Store in SQLite", "Ask local assistant"], "evidence": "Checked README.md, MainActivity.kt, and Gradle files in the public WislafaAI repository.", "limitations": "Experimental Android application; not presented as a released commercial product.", "tech": ["Kotlin", "Android", "Qwen2.5 0.5B", "SQLite", "On-device OCR", "Local LLM"], "links": [["Source repository", "https://github.com/WiznAlgo/WislafaAI"]]}, "nadaflap": {"context": "NadaFlap is a singing-practice game concept inspired by side-scrolling rhythm games. Instead of controlling the character only with taps, the player follows a reference melody and uses pitch accuracy to guide gameplay.", "build": "The project README describes reference-audio upload/recording, melody extraction, microphone recording, pitch-guided gameplay, instrumental backing, and optional post-game pitch correction. A Capacitor Android packaging setup and GitHub Actions APK workflow are documented.", "flow": ["Load reference audio", "Extract melody", "Sing / detect pitch", "Review recorded result"], "evidence": "Checked README.md, package.json, and capacitor.config.json in the public nadaflap-by-WiznAlgo repository.", "limitations": "Experimental project. The repository documents its intended APK build flow; this portfolio does not claim a store release or measured pitch-detection accuracy.", "tech": ["Capacitor", "Android", "Audio processing", "Pitch detection", "PSOLA", "GitHub Actions"], "links": [["Source repository", "https://github.com/WiznAlgo/nadaflap-by-WiznAlgo"]]}, "repo-manager": {"context": "repo.sh is a browser-based utility for managing GitHub repositories. It explores how routine repository tasks can be grouped into a straightforward interface.", "build": "The README describes a static HTML/CSS/JavaScript application that uses the GitHub REST and Git Data APIs. Features include repository creation, rename/delete, folder-tree navigation, file editing, multi-file upload, ZIP extraction, bulk deletion, and local activity logging.", "flow": ["User supplies own token", "Browse repository tree", "Edit / upload files", "Commit changes to GitHub"], "evidence": "Checked README.md and index.html in the public Wizn-auto-repo-git repository.", "limitations": "The README explicitly notes that the personal access token is handled in the user's browser storage. Users should use the least-privileged token possible and avoid shared devices. This is a utility prototype, not an official GitHub product.", "tech": ["HTML", "CSS", "JavaScript", "GitHub REST API", "Git Data API", "ZIP handling"], "links": [["Source repository", "https://github.com/WiznAlgo/Wizn-auto-repo-git"]]}, "market-analysis": {"context": "WiznAlgo Market Analysis is a product-interface exploration for viewing market data, technical context, and analysis workflows across crypto, forex, indices, and commodities.", "build": "The public source is a Next.js 16 and React 19 frontend with dashboard, prediction, signal, and pair-analysis routes. The checked market-data module generates sample OHLC candle data; backend feeds and advanced AI/ML components are described as planned, not demonstrated as live services.", "flow": ["Select a market pair", "View sample chart", "Explore analysis panels", "Review strategy concepts"], "evidence": "Checked repository README.md, package.json, and src/lib/market-data.ts.", "limitations": "Frontend prototype only. Market candles are generated sample data; no live broker feed, production prediction engine, or trading recommendation is claimed.", "tech": ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Zustand", "Lightweight Charts"], "links": [["Source repository", "https://github.com/WiznAlgo/WiznAlgo"]]}, "tengger": {"context": "Suku Tengger — Penjaga Bromo is a cultural editorial website created to present a topic through a deliberate visual mood and narrative layout.", "build": "The repository contains a standalone HTML page with custom CSS, navigation, responsive layout, typography, and an earth-and-gold colour palette. Its design uses a dark background and editorial sections to keep the story central.", "flow": ["Choose story theme", "Build visual identity", "Structure page sections", "Publish static page"], "evidence": "Checked index.html, README.md, and vercel.json in the public Tengger repository.", "limitations": "A static presentation website, not an official cultural archive or a researched publication. Content accuracy should be checked by a subject-matter reviewer before broader public use.", "tech": ["HTML", "CSS", "JavaScript", "Responsive design", "Vercel"], "links": [["Source repository", "https://github.com/WiznAlgo/Tengger"]]}, "fay-bot": {"context": "A private experimental WhatsApp AI assistant prototype combining a chat assistant backend with a small browser-based connection panel.", "build": "The private source repository includes a TypeScript/Express server, Baileys connection management, QR status generation, a React/Vite panel, and Google Gemini integration. Only implementation-level information relevant to the project is summarised here.", "flow": ["Open connection panel", "Pair WhatsApp session", "Server receives messages", "AI service drafts response"], "evidence": "The private Fay-bot repository was inspected through the connected GitHub account, including README.md, package.json, server.ts, and src/App.tsx.", "limitations": "Private experimental prototype. Source links and personal prompt material are intentionally excluded. It is not represented as a production-grade support service.", "tech": ["Node.js", "TypeScript", "Express", "Baileys", "Google Gemini", "React / Vite"], "links": []} , "swing-breakout": {"context": "Swing Breakout V2.0 is a TradingView indicator previously featured in the legacy WiznAlgo portfolio. It represents an earlier strand of the owner's work exploring chart structure and technical-analysis tooling.", "build": "The prior portfolio describes the indicator as a custom script for mapping swing structure and helping identify breakout areas. It links to a public TradingView script page and a separate indicator-service page.", "flow": ["Review swing structure", "Identify potential breakout area", "Use chart overlay as analysis aid", "Apply independent risk review"], "evidence": "Checked the legacy Portofolio-WiznAlgo README and src/App.jsx, which link to the published Swing Breakout V2.0 TradingView script.", "limitations": "This is a chart-analysis aid, not a trading signal guarantee. No backtest results, win rate, accuracy, profitability, or current maintenance status are claimed. Trading decisions require independent validation and risk controls.", "tech": ["Pine Script", "TradingView", "Market Structure", "Breakout Analysis"], "links": [["Open TradingView script", "https://www.tradingview.com/script/kiyXAEYU-Swing-Breakout-V2-0/"], ["Indicator service page", "https://lynk.id/mazalgo"]]}};
  const caseDialog = document.getElementById('caseDialog');
  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => { const el=byId(id); if(el) el.textContent=value ?? ''; };
  const openCase = (id) => {
    const item = caseNotes[id];
    const projectCard = document.querySelector(`.work-card[data-id="${CSS.escape(id)}"]`);
    const cardTitle = projectCard?.querySelector('h3')?.innerText.replace(/\n/g,' ').trim();
    if (!item || !caseDialog) return;
    const card = projectCard;
    const data = {
      title: cardTitle || (id === 'ceir-prime' ? 'CEIR Prime' : id),
      number: id === 'ceir-prime' ? '01 / 12' : (card?.querySelector('.work-number')?.textContent || 'PROJECT FILE'),
      status: card?.querySelector('.work-status')?.textContent.trim() || 'PROJECT NOTES',
      kind: card?.querySelector('.work-kind')?.textContent.trim() || 'BUSINESS SYSTEM',
      mark: card?.querySelector('.work-art strong')?.textContent.trim() || 'CP.',
      tech: [...(card?.querySelectorAll('.tag-list span') || [])].map(el=>el.textContent.trim()).filter(Boolean)
    };
    setText('caseDialogTitle',data.title);
    setText('caseDialogNumber',data.number);
    setText('caseDialogStatus',data.status);
    setText('caseDialogKind',data.kind);
    setText('caseDialogMark',data.mark.replace(/\.$/,''));
    setText('caseDialogSummary',card?.querySelector('.work-summary')?.textContent.trim() || document.querySelector('.featured-lede')?.textContent.trim());
    setText('caseDialogContext',item.context);
    setText('caseDialogBuild',item.build);
    setText('caseDialogEvidence',item.evidence);
    setText('caseDialogLimitations',item.limitations);
    const flow=byId('caseDialogFlow');
    if(flow){
      flow.replaceChildren();
      item.flow.forEach((step,i)=>{
        const node=document.createElement('div'); node.className='case-flow-step';
        const small=document.createElement('small'); small.textContent=`STEP 0${i+1}`;
        const strong=document.createElement('strong'); strong.textContent=step;
        node.append(small,strong); flow.append(node);
      });
    }
    const tech=byId('caseDialogTech');
    if(tech){ tech.replaceChildren(); (item.tech.length?item.tech:data.tech).forEach(name=>{const tag=document.createElement('span');tag.textContent=name;tech.append(tag);}); }
    const actions=byId('caseDialogActions');
    if(actions){ actions.replaceChildren(); item.links.forEach(([label,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label+' ↗';actions.append(a);}); }
    if(!caseDialog.open) caseDialog.showModal();
  };
  document.querySelectorAll('[data-case-open]').forEach(button=>button.addEventListener('click',()=>openCase(button.dataset.caseOpen)));
  byId('caseDialogClose')?.addEventListener('click',()=>caseDialog?.close());
  caseDialog?.addEventListener('click',(event)=>{ if(event.target===caseDialog) caseDialog.close(); });
  caseDialog?.addEventListener('close',()=>{ document.body.style.removeProperty('overflow'); });
  caseDialog?.addEventListener('cancel',()=>{ document.body.style.removeProperty('overflow'); });

  // Vanta.NET is a single, low-contrast hero atmosphere. Keep a CSS fallback on
  // small screens, low-power devices, and reduced-motion preferences.
  let vantaEffect = null;
  const vantaHost = document.getElementById('vantaHero');
  if (vantaHost && !reduceMotion && finePointer && window.innerWidth > 760 && window.VANTA?.NET && window.THREE) {
    try {
      vantaEffect = window.VANTA.NET({
        el: vantaHost,
        THREE: window.THREE,
        mouseControls: true,
        touchControls: false,
        gyroControls: false,
        minHeight: 360,
        minWidth: 320,
        scale: 1,
        scaleMobile: 0.7,
        color: 0x39bfd0,
        backgroundColor: 0x070b10,
        points: 9,
        maxDistance: 22,
        spacing: 17,
        showDots: true
      });
      window.addEventListener('pagehide', () => vantaEffect?.destroy(), { once: true });
    } catch (error) {
      console.warn('Vanta background unavailable; CSS fallback remains active.', error);
    }
  }

  // Original compact orbit animation rendered with Lottie. The SVG fallback
  // remains visible when the player or its local JSON asset cannot be loaded.
  const orbitLottie = document.getElementById('orbitLottie');
  if (orbitLottie && window.lottie && !reduceMotion) {
    try {
      const fallback = orbitLottie.querySelector('.lottie-fallback');
      const animation = window.lottie.loadAnimation({
        container: orbitLottie,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: 'assets/orbit-lottie.json',
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet' }
      });
      animation.addEventListener('DOMLoaded', () => fallback?.remove());
      animation.addEventListener('data_failed', () => animation.destroy());
    } catch (error) {
      console.warn('Lottie animation unavailable; SVG fallback remains active.', error);
    }
  }

  // Rough Notation highlights key phrases once they enter the viewport.
  if (window.RoughNotation?.annotate && !reduceMotion) {
    const annotated = new WeakSet();
    const roughOptions = {
      underline: { type: 'underline', color: '#63d8e8', strokeWidth: 2.2, padding: 4, iterations: 2, animationDuration: 720 },
      circle: { type: 'circle', color: '#63d8e8', strokeWidth: 2, padding: 5, iterations: 2, animationDuration: 850 },
      highlight: { type: 'highlight', color: 'rgba(61, 190, 205, .24)', padding: 3, animationDuration: 620, iterations: 1 }
    };
    const revealAnnotations = (elements) => elements.forEach((element) => {
      if (annotated.has(element)) return;
      const type = element.dataset.rough || 'underline';
      const config = roughOptions[type] || roughOptions.underline;
      try {
        window.RoughNotation.annotate(element, { ...config, multiline: true }).show();
        annotated.add(element);
      } catch (error) {
        console.warn('Rough Notation skipped an element.', error);
      }
    });
    const roughTargets = [...document.querySelectorAll('[data-rough]')];
    if ('IntersectionObserver' in window) {
      const roughObserver = new IntersectionObserver((entries) => {
        const visible = entries.filter(entry => entry.isIntersecting).map(entry => entry.target);
        revealAnnotations(visible);
        visible.forEach(element => roughObserver.unobserve(element));
      }, { threshold: 0.35 });
      roughTargets.forEach(element => roughObserver.observe(element));
    } else revealAnnotations(roughTargets);
  }

  // Graceful fallback for the legacy logo hosted in the public GitHub repository.
  document.querySelectorAll('.identity-mark img, .contact-logo img').forEach((img) => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      img.parentElement?.classList.add('logo-load-failed');
    }, { once: true });
  });

})();
