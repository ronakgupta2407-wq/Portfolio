import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { portfolio } from './data/portfolio.js';
import { getPaletteConfig } from './data/palettes.js';
import HackerBackground from './components/HackerBackground.jsx';
import Loader from './components/Loader.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import CommandMenu from './components/CommandMenu.jsx';
import ThemeControls from './components/ThemeControls.jsx';
import Hero from './components/Hero.jsx';
import { MarqueeBand, ScrollRail } from './components/MotionPrimitives.jsx';
import {
  AboutSection,
  ContactSection,
  JourneySection,
  PipelineSection,
  ProjectsSection,
  ToolkitSection,
} from './components/Sections.jsx';

const SECTIONS = [
  { id: 'home', label: 'Intro' },
  { id: 'about', label: 'Profile' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'projects', label: 'Work' },
  { id: 'pipeline', label: 'CI/CD' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const NAV_LINKS = [
  ['Profile', '#about'],
  ['Toolkit', '#skills'],
  ['Work', '#projects'],
  ['CI/CD', '#pipeline'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
];

function readStoredPalette() {
  try {
    const val = window.localStorage.getItem('ronak-palette');
    return ['crimson', 'emerald', 'arctic'].includes(val) ? val : 'crimson';
  } catch {
    return 'crimson';
  }
}

export default function App() {
  const reduceMotion = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [palette, setPalette] = useState(readStoredPalette);
  const [commandOpen, setCommandOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const lenisRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 });

  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    const cfg = getPaletteConfig(palette);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', cfg.bg);
    try {
      window.localStorage.setItem('ronak-palette', palette);
    } catch {
      // Storage unavailable; keep in memory.
    }
  }, [palette]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Buttery smooth inertia scrolling via Lenis
  useEffect(() => {
    if (reduceMotion) return undefined;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchor = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72, duration: 1.0 });
      }
    };
    document.addEventListener('click', handleAnchor);

    return () => {
      document.removeEventListener('click', handleAnchor);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (loading || commandOpen) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [loading, commandOpen]);

  // Track active section for rail & header
  useEffect(() => {
    const nodes = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!nodes.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const navigateTo = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const replayLoader = useCallback(() => {
    window.scrollTo({ top: 0 });
    setLoading(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <HackerBackground
          speed={0.8}
          opacity={0.2}
          color="#00ff88"
          cyanColor="#62e7ff"
        />

        <motion.div className="top-progress" style={{ scaleX: progress }} aria-hidden="true" />

        <AnimatePresence>
          {loading && <Loader onFinish={finishLoading} reduceMotion={reduceMotion} />}
        </AnimatePresence>

        <CommandMenu
          open={commandOpen}
          onClose={setCommandOpen}
          palette={palette}
          onSelectPalette={setPalette}
          onNavigate={navigateTo}
          onReplayLoader={replayLoader}
          portfolio={portfolio}
        />

        <CustomCursor reduceMotion={reduceMotion} />
        <ScrollRail activeSection={activeSection} sections={SECTIONS} />

        <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
          <div className="header-inner">
            <a href="#home" className="brand-mark" aria-label="Ronak Gupta home">
              <span className="brand-hex" aria-hidden="true" />
              <span className="brand-name">
                RONAK <em>GUPTA</em>
              </span>
            </a>

            <nav
              className={`header-nav${menuOpen ? ' is-open' : ''}`}
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map(([label, href], idx) => {
                const id = href.slice(1);
                return (
                  <a
                    key={href}
                    href={href}
                    className={activeSection === id ? 'is-active' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="nav-num">0{idx + 1}</span>
                    <span>{label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="header-right">
              <ThemeControls
                palette={palette}
                onSelectPalette={setPalette}
                onOpenCommand={() => setCommandOpen(true)}
              />
              <button
                type="button"
                className="menu-btn"
                aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </header>

        <main className="page-main">
          <Hero
            portfolio={portfolio}
            loading={loading}
            reduceMotion={reduceMotion}
            onOpenCommand={() => setCommandOpen(true)}
          />

          <MarqueeBand
            items={[
              'Interactive Code Canvas',
              'Systems Architecture',
              'CI/CD Automation',
              'Product Strategy',
              'MITS Gwalior',
            ]}
            reduceMotion={reduceMotion}
          />

          <AboutSection portfolio={portfolio} reduceMotion={reduceMotion} />
          <ToolkitSection portfolio={portfolio} reduceMotion={reduceMotion} />
          <ProjectsSection portfolio={portfolio} reduceMotion={reduceMotion} />

          <MarqueeBand
            items={[
              'Built To Stand Apart',
              'Automated Deployment',
              'Zero Fluff',
              'Dark-Room Precision',
            ]}
            reverse
            reduceMotion={reduceMotion}
          />

          <PipelineSection reduceMotion={reduceMotion} />
          <JourneySection portfolio={portfolio} reduceMotion={reduceMotion} />
          <ContactSection
            portfolio={portfolio}
            palette={palette}
            onSelectPalette={setPalette}
            reduceMotion={reduceMotion}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
