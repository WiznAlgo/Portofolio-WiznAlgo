import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  Github,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Pause,
  Play,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";

const profile = {
  name: "WiznAlgo",
  fullName: "Wisnu Aji",
  role: "Algorithmic Trader & Developer",
  location: "Kediri, East Java, Indonesia",
  email: "wisnutugas123@gmail.com",
  whatsapp: "6282233412942",
  github: "https://github.com/WiznAlgo",
  tradingView: "https://www.tradingview.com/script/kiyXAEYU-Swing-Breakout-V2-0/",
  indicatorService: "https://lynk.id/mazalgo",
  statement: "Markets are driven by emotion. Code is driven by logic.",
  summary:
    "Saya membangun trading system, automasi, dan digital interface dengan satu pendekatan: memahami masalah, menyusun logika, lalu mengubahnya menjadi sesuatu yang bisa digunakan.",
};

const navigation = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Arsenal", href: "#arsenal" },
  { label: "Works", href: "#works" },
  { label: "Contact", href: "#contact" },
];

const metrics = [
  { value: "3+", label: "Years coding" },
  { value: "7", label: "Months web dev" },
  { value: "9", label: "Public repositories" },
];

const journey = [
  {
    year: "2023",
    title: "Coding Foundation",
    description:
      "Mulai memperkuat logika pemrograman, scripting, dan cara berpikir sistematis untuk menyelesaikan masalah teknis.",
  },
  {
    year: "2024",
    title: "Trading Automation",
    description:
      "Mendalami strategi market, backtesting, integrasi API, serta eksperimen robot trading untuk workflow yang lebih objektif.",
  },
  {
    year: "2025",
    title: "Web Development",
    description:
      "Masuk ke React, TypeScript, Vite, Tailwind, deployment Vercel, dan mulai membangun website serta landing page.",
  },
  {
    year: "NOW",
    title: "System Builder",
    description:
      "Menggabungkan trading, automation, dan web interface menjadi ekosistem tools yang rapi, bisa dipresentasikan, dan terus dikembangkan.",
  },
];

const arsenal = [
  {
    number: "01",
    title: "Development",
    subtitle: "Building the interface",
    tools: ["JavaScript", "TypeScript", "React", "Python", "C++"],
  },
  {
    number: "02",
    title: "Trading systems",
    subtitle: "Logic behind the market",
    tools: ["MQL4 / MQL5", "Pine Script", "Backtesting", "Market Structure", "Risk Management"],
  },
  {
    number: "03",
    title: "Infrastructure",
    subtitle: "Connecting the pieces",
    tools: ["Node.js", "REST API", "Bash", "Vite", "Tailwind CSS", "Vercel"],
  },
];

const projects = [
  {
    number: "01",
    title: "Wiznify",
    category: "WEB APP",
    status: "LIVE PREVIEW",
    description:
      "Eksplorasi interface modern, integrasi API, dan pengalaman digital berbasis musik serta AI.",
    tags: ["React", "TypeScript", "API", "Vercel"],
    live: "https://wiznify-v3.vercel.app/",
    repo: "https://github.com/WiznAlgo/Wiznify",
    featured: true,
  },
  {
    number: "02",
    title: "Snack Fibonacci",
    category: "LANDING PAGE",
    status: "LIVE",
    description:
      "Landing page brand makanan sekolah dengan product showcase, storytelling, dan alur pre-order WhatsApp.",
    tags: ["React", "TypeScript", "Vite", "Tailwind"],
    live: "https://snack-fibonacci.vercel.app/",
    repo: "https://github.com/WiznAlgo/Snack-Fibonacci",
  },
  {
    number: "03",
    title: "Swing Breakout V2.0",
    category: "TRADING TOOLS",
    status: "TRADINGVIEW",
    description:
      "Indikator custom untuk membaca swing structure, breakout area, dan validasi setup dengan visual chart yang bersih.",
    tags: ["Pine Script", "TradingView", "Market Structure"],
    live: profile.tradingView,
    repo: profile.indicatorService,
  },
  {
    number: "04",
    title: "JavaScript Bot Automation",
    category: "AUTOMATION",
    status: "PRIVATE BUILD",
    description:
      "Bot automation berbasis JavaScript untuk workflow chat, response handling, dan automasi task.",
    tags: ["JavaScript", "Node.js", "WhatsApp", "Automation"],
    live: "#contact",
    repo: profile.github,
  },
  {
    number: "05",
    title: "AirBot Blueprint",
    category: "SYSTEM DESIGN",
    status: "BLUEPRINT",
    description:
      "Rancangan sistem WhatsApp bot untuk barcode/OCR, filter IMEI, manajemen saldo, admin flow, dan activity log.",
    tags: ["JavaScript", "OCR", "Automation", "System Design"],
    live: "#contact",
    repo: "https://github.com/WiznAlgo/BLUEPRINT-Bot-WhatsApp-Create-IMAGE",
  },
  {
    number: "06",
    title: "XAUUSD Scalping Bot",
    category: "ALGO TRADING",
    status: "IN PROGRESS",
    description:
      "Eksperimen robot scalping dengan fokus pada rule-based entry, risk parameter, backtest loop, dan automation bridge.",
    tags: ["Python", "MQL4/5", "Backtesting", "Risk"],
    live: "#contact",
    repo: profile.github,
  },
];

function whatsappUrl(message) {
  return "https://wa.me/" + profile.whatsapp + "?text=" + encodeURIComponent(message);
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ index, eyebrow, title, description, light = false }) {
  return (
    <div className={"section-heading" + (light ? " section-heading-light" : "")}>
      <div className="section-kicker">
        <span>{index}</span>
        <span className="kicker-line" />
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Brand({ compact = false }) {
  return (
    <a href="#home" className={"brand" + (compact ? " brand-compact" : "")} aria-label="WiznAlgo home">
      <span className="brand-icon">
        <img src="/wiznalgo-logo.png" alt="" />
      </span>
      <span className="brand-word">WIZNALGO<span>.</span></span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="header-contact" href="#contact">
          LET'S TALK <ArrowUpRight size={15} />
        </a>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            aria-label="Mobile navigation"
          >
            {navigation.map((item, index) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>0{index + 1}</span>{item.label}<ArrowUpRight size={15} />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <Reveal>
            <div className="eyebrow"><span className="status-dot" /> INDEPENDENT DIGITAL BUILDER <span className="eyebrow-divider">/</span> KEDIRI, ID</div>
            <h1>WISNU<br /><span>AJI</span><i>.</i></h1>
            <p className="hero-role">ALGORITHMIC TRADER <span>+</span> DEVELOPER</p>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#works">Explore my work <ArrowDownRight size={17} /></a>
              <a className="button button-outline" href={profile.github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={16} /></a>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-art" delay={0.12}>
          <div className="hero-art-top">
            <span>PERSONAL PORTFOLIO</span>
            <span>EST. 2023 — PRESENT</span>
          </div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="hero-logo-wrap">
            <div className="hero-logo-glow" />
            <img src="/wiznalgo-logo.png" alt="WiznAlgo logo" className="hero-logo" />
          </div>
          <div className="orbit-label orbit-label-top"><Activity size={13} /> SYSTEMS THINKING</div>
          <div className="orbit-label orbit-label-right"><Code2 size={13} /> LOGIC FIRST</div>
          <div className="orbit-label orbit-label-bottom"><Zap size={13} /> BUILD / TEST / IMPROVE</div>
          <div className="hero-coordinate">07°49' S<br />112°01' E</div>
          <div className="hero-index">01 <span>/ 06</span></div>
        </Reveal>
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <a href="#about" aria-label="Scroll to about"><ArrowDown size={16} /></a>
        <span>TRADING SYSTEMS · AUTOMATION · DIGITAL PRODUCTS</span>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["SYSTEM DESIGN", "ALGORITHMIC TRADING", "WEB DEVELOPMENT", "AUTOMATION", "CONTINUOUS LEARNING"];
  return (
    <div className="marquee" aria-label="Areas of focus">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => (
          <span key={index}>{item}<i>✳</i></span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="about-section section-dark" id="about">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="A LITTLE INTRODUCTION"
            title={<>THINK IN SYSTEMS.<br /><span>BUILD WITH PURPOSE.</span></>}
            description="Saya tertarik pada titik temu antara market, software, dan automasi. Bukan sekadar membuat sesuatu terlihat bekerja, tetapi memahami bagaimana setiap bagian saling terhubung."
            light
          />
        </Reveal>
        <div className="about-lower">
          <Reveal className="about-note">
            <span className="note-mark">“</span>
            <p>{profile.statement}</p>
            <span className="note-caption">— WIZNALGO / WORKING PRINCIPLE</span>
          </Reveal>
          <div className="metrics-grid">
            {metrics.map((item, index) => (
              <Reveal key={item.label} className="metric-card" delay={index * 0.08}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="about-foot">
          <span><MapPin size={14} /> {profile.location}</span>
          <span><Terminal size={14} /> LEARNING BY BUILDING</span>
          <span>01 — 06</span>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="journey-section section-paper" id="journey">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="THE PROCESS SO FAR"
            title={<>CAREER<br /><span>TIMELINE.</span></>}
            description="Perjalanan belajar dan membangun proyek, satu tahap demi satu tahap."
          />
        </Reveal>
        <div className="timeline">
          {journey.map((item, index) => (
            <Reveal key={item.year} className="timeline-row" delay={index * 0.06}>
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-content">
                <div className="timeline-meta">MILESTONE / 0{index + 1}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <ArrowUpRight className="timeline-arrow" size={19} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Arsenal() {
  return (
    <section className="arsenal-section section-dark" id="arsenal">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="TOOLS & TECHNOLOGIES"
            title={<>PRODUCTION<br /><span>ARSENAL.</span></>}
            description="Teknologi yang saya gunakan untuk membangun, menguji, dan menghubungkan ide menjadi sistem."
            light
          />
        </Reveal>
        <div className="arsenal-grid">
          {arsenal.map((group, index) => (
            <Reveal key={group.number} className="arsenal-card" delay={index * 0.08}>
              <div className="arsenal-card-top"><span>{group.number} / 03</span><Layers3 size={18} /></div>
              <h3>{group.title}</h3>
              <p>{group.subtitle}</p>
              <div className="tool-list">
                {group.tools.map((tool) => <span key={tool}>{tool}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="arsenal-footer">
          <span>THE STACK IS A TOOLBOX, NOT THE FINISH LINE.</span>
          <span>SELECTED TECHNOLOGIES <ArrowDownRight size={14} /></span>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal className={"project-card" + (project.featured ? " project-featured" : "")} delay={(index % 2) * 0.07}>
      <div className={"project-visual project-visual-" + (index % 4)}>
        <div className="project-window-bar"><span /><span /><span /><small>{project.category}</small></div>
        <div className="project-visual-content">
          <span className="visual-index">W / 0{index + 1}</span>
          <strong>{project.title}</strong>
          <div className="visual-lines"><i /><i /><i /></div>
          <span className="visual-stamp">{project.status}</span>
        </div>
        <span className="project-number">{project.number}</span>
      </div>
      <div className="project-info">
        <div className="project-info-top"><span>{project.category}</span><span className="project-status"><i />{project.status}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-links">
          <a href={project.live} target={project.live.startsWith("http") ? "_blank" : undefined} rel={project.live.startsWith("http") ? "noreferrer" : undefined}>
            View project <ArrowUpRight size={15} />
          </a>
          <a href={project.repo} target="_blank" rel="noreferrer" aria-label={"Open link for " + project.title}>
            <Github size={16} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}

function Works() {
  return (
    <section className="works-section section-paper" id="works">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="SELECTED PROJECTS"
            title={<>SELECTED<br /><span>WORKS.</span></>}
            description="Beberapa eksperimen dan project yang mewakili area eksplorasi saya."
          />
        </Reveal>
        <div className="works-toolbar"><span>INDEX / 06 PROJECTS</span><span>WEB · AUTOMATION · TRADING</span></div>
        <div className="projects-grid">
          {projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}
        </div>
        <div className="works-bottom">
          <span>MORE EXPERIMENTS & SOURCE CODE</span>
          <a href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

function MiniArcade() {
  const [running, setRunning] = useState(false);
  const [jumping, setJumping] = useState(false);
  const [score, setScore] = useState(0);

  function jump() {
    if (!running || jumping) return;
    setJumping(true);
    setScore((value) => value + 1);
    window.setTimeout(() => setJumping(false), 580);
  }

  return (
    <section className="arcade-section section-dark" id="arcade">
      <div className="section-shell arcade-shell">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="A SMALL INTERACTIVE BREAK"
            title={<>MINI<br /><span>ARCADE.</span></>}
            description="Sedikit ruang untuk bermain. Tekan jump untuk menghindari blok yang bergerak."
            light
          />
        </Reveal>
        <Reveal className="arcade-console">
          <div className="arcade-topbar">
            <div><span className="arcade-live-dot" /> BYTE RUNNER <small>WIZNALGO MINI LAB</small></div>
            <div className="arcade-score">JUMPS <strong>{String(score).padStart(3, "0")}</strong></div>
          </div>
          <div className={"arcade-screen" + (running ? " is-running" : "")}>
            <div className="arcade-grid-bg" />
            <div className={"arcade-character" + (jumping ? " is-jumping" : "")}><span /></div>
            <div className="arcade-obstacle" />
            <div className="arcade-ground" />
            {!running && <div className="arcade-start-overlay"><span>READY WHEN YOU ARE</span><strong>BYTE RUNNER</strong><small>A tiny break between builds.</small></div>}
          </div>
          <div className="arcade-controls">
            <span>SPACE / TAP TO JUMP</span>
            <div>
              <button type="button" className="arcade-secondary" onClick={() => { setRunning(false); setScore(0); }}>RESET</button>
              <button type="button" className="arcade-primary" onClick={() => setRunning((value) => !value)}>
                {running ? <><Pause size={14} /> PAUSE</> : <><Play size={14} /> START</>}
              </button>
              <button type="button" className="arcade-jump" disabled={!running} onClick={jump}>JUMP <ArrowUpRight size={14} /></button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = "mailto:" + profile.email;
    }
  }

  return (
    <section className="contact-section section-paper" id="contact">
      <div className="section-shell">
        <Reveal>
          <div className="contact-kicker"><span>06</span><span className="kicker-line" /><span>HAVE A PROJECT IN MIND?</span></div>
          <div className="contact-heading">
            <h2>LET'S WORK<br /><span>TOGETHER.</span></h2>
            <p>Terbuka untuk diskusi seputar project, website, automation, trading tools, atau kolaborasi pengembangan sistem.</p>
          </div>
        </Reveal>
        <div className="contact-layout">
          <Reveal className="contact-links">
            <a href={whatsappUrl("Halo WiznAlgo, saya ingin berdiskusi mengenai sebuah project.")} target="_blank" rel="noreferrer">
              <span className="contact-icon">WA</span><span><small>WHATSAPP</small><strong>Start a conversation</strong></span><ArrowUpRight size={18} />
            </a>
            <button type="button" onClick={copyEmail}>
              <span className="contact-icon">@</span><span><small>EMAIL</small><strong>{copied ? "Email copied!" : "Copy email address"}</strong></span>{copied ? <Check size={18} /> : <ArrowUpRight size={18} />}
            </button>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <span className="contact-icon"><Github size={18} /></span><span><small>GITHUB</small><strong>Explore repositories</strong></span><ArrowUpRight size={18} />
            </a>
          </Reveal>
          <Reveal className="contact-aside" delay={0.1}>
            <div className="contact-aside-top"><Sparkles size={18} /><span>LET'S MAKE IT USEFUL.</span></div>
            <p>Good systems start with clear questions, honest constraints, and a willingness to improve.</p>
            <span className="contact-signature">WIZNALGO<span>.</span></span>
            <div className="contact-location"><MapPin size={14} /> KEDIRI, EAST JAVA, INDONESIA</div>
          </Reveal>
        </div>
        <footer className="site-footer">
          <Brand compact />
          <span>CRAFTING ORDER OUT OF CHAOS.</span>
          <a href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
          <small>© {new Date().getFullYear()} WIZNALGO</small>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(available > 0 ? (window.scrollY / available) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <main className="portfolio-app">
      <div className="scroll-progress" style={{ width: scrollProgress + "%" }} />
      <Header />
      <Hero />
      <Marquee />
      <About />
      <Journey />
      <Arsenal />
      <Works />
      <MiniArcade />
      <Contact />
      <a className="floating-contact" href="#contact" aria-label="Go to contact"><ArrowUpRight size={17} /><span>LET'S TALK</span></a>
    </main>
  );
}
