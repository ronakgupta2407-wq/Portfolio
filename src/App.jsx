import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { portfolio } from './data/portfolio.js';

const roles = ['Developer', 'Problem Solver', 'Business Thinker'];
const navItems = [
  ['About', '#about'],
  ['Toolkit', '#skills'],
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
];

function Loader({ onFinish, reduceMotion }) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, reduceMotion ? 120 : 1850);
    return () => window.clearTimeout(timer);
  }, [onFinish, reduceMotion]);

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0.1 : 0.5 }}
      aria-label="Loading portfolio"
    >
      <motion.div
        className="loader-curtain loader-curtain-top"
        exit={{ y: '-100%' }}
        transition={{ duration: reduceMotion ? 0.1 : 0.5, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="loader-curtain loader-curtain-bottom"
        exit={{ y: '100%' }}
        transition={{ duration: reduceMotion ? 0.1 : 0.5, ease: [0.76, 0, 0.24, 1] }}
      />
      <div className="loader-content">
        <div className="loader-mark"><Code2 size={20} /></div>
        <p className="terminal-line"><span>&gt;</span> initializing ronak.exe</p>
        <div className="loader-track"><span /></div>
        <button className="loader-skip" onClick={onFinish}>Skip intro <ArrowRight size={13} /></button>
      </div>
    </motion.div>
  );
}

function ParticleField({ reduceMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;
    let frame = 0;
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: -1000, y: -1000 };
    const count = window.innerWidth < 600 ? 34 : 62;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        radius: Math.random() * 1.6 + 0.6,
      }));
      paint();
    };

    const paint = () => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        if (!reduceMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 110 && distance > 0) {
            particle.x -= (dx / distance) * 0.42;
            particle.y -= (dy / distance) * 0.42;
          }
        }
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = 'rgba(107, 220, 255, 0.72)';
        context.fill();
        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < 125) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(94, 143, 255, ${0.19 * (1 - distance / 125)})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      });
      if (!reduceMotion) frame = window.requestAnimationFrame(paint);
    };

    const movePointer = (event) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
    };
    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', movePointer);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', movePointer);
    };
  }, [reduceMotion]);

  return <canvas className="particle-field" ref={canvasRef} aria-hidden="true" />;
}

function SectionHeading({ eyebrow, children, note }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{children}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function EmptyState({ children }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><Sparkles size={18} /></span>
      <p>{children}</p>
    </div>
  );
}

function SocialLink({ href, label, children, external = true }) {
  if (!href) return null;
  return (
    <a
      className="social-link"
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}<span>{label}</span><ArrowUpRight size={14} />
    </a>
  );
}

function App() {
  const reduceMotion = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem('ronak-theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [roleIndex, setRoleIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });
  const [cursorActive, setCursorActive] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.25 });
  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
    try {
      window.localStorage.setItem('ronak-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Theme selection still works when storage is unavailable.
    }
  }, [darkMode]);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 2400);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || reduceMotion) return undefined;
    const move = (event) => setCursorPosition({ x: event.clientX, y: event.clientY });
    const over = (event) => setCursorActive(Boolean(event.target.closest('a, button')));
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
    };
  }, [reduceMotion]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="app-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <AnimatePresence>{loading && <Loader onFinish={finishLoading} reduceMotion={reduceMotion} />}</AnimatePresence>

      <motion.div
        className={`custom-cursor${cursorActive ? ' is-active' : ''}`}
        style={{ x: cursorPosition.x, y: cursorPosition.y }}
        aria-hidden="true"
      />

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Ronak Gupta, home">
          <span className="wordmark-icon">r<span>.</span></span>
          <span className="wordmark-name">ronak<span>gupta</span></span>
        </a>
        <nav className={`main-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={14} /></a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle icon-button"
            type="button"
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} theme`}
            onClick={() => setDarkMode((value) => !value)}
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="menu-toggle icon-button"
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <ParticleField reduceMotion={reduceMotion} />
          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: loading ? 0.15 : 0.05 }}
            >
              <p className="eyebrow hero-eyebrow"><span className="status-dot" /> AVAILABLE FOR WHAT&apos;S NEXT</p>
              <h1>Hi, I&apos;m Ronak.<br />I write code that<br /><span className="gradient-text">means business.</span></h1>
              <p className="hero-description">
                A CSBS undergrad at MITS, curious about the space where thoughtful engineering meets real-world impact.
              </p>
              <div className="role-line">
                <span className="role-prefix">Currently a</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    className="role-word"
                    key={roles[roleIndex]}
                    initial={reduceMotion ? false : { opacity: 0, y: 9 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -9 }}
                    transition={{ duration: 0.25 }}
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="typing-caret" aria-hidden="true" />
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={16} /></a>
                <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
              </div>
              <div className="hero-socials">
                <SocialLink href={portfolio.links.github} label="GitHub"><Github size={15} /></SocialLink>
                <SocialLink href={portfolio.links.linkedin} label="LinkedIn"><Linkedin size={15} /></SocialLink>
                <SocialLink href={portfolio.links.email} label="Email" external={false}><Mail size={15} /></SocialLink>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              aria-hidden="true"
            >
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="visual-glow" />
              <div className="visual-core"><span>RG</span><i /></div>
              <div className="float-chip chip-code"><Code2 size={15} /><span>build()</span></div>
              <div className="float-chip chip-idea"><Sparkles size={15} /><span>impact × intent</span></div>
              <div className="visual-caption"><span className="caption-line" /> A little logic. A lot of curiosity.</div>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          <div className="hero-index"><span>01</span> / 05</div>
        </section>

        <motion.section
          className="about section-wrap section-block"
          id="about"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" note="Curiosity is my favorite starting point.">
            Half engineer, half strategist,<br /><span className="gradient-text">fully curious.</span>
          </SectionHeading>
          <div className="about-layout">
            <p className="about-lead">
              I&apos;m drawn to the questions behind the code: <span>who does it help, what does it change, and how can we make it better?</span>
            </p>
            <div className="about-card glass-card">
              <div className="card-icon"><GraduationCap size={19} /></div>
              <div>
                <p className="card-label">CURRENTLY LEARNING</p>
                <h3>{portfolio.education.degree}</h3>
                <p className="card-subtitle">{portfolio.education.institution}</p>
              </div>
              <span className="year-pill">{portfolio.education.graduationYear}</span>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="skills section-wrap section-block"
          id="skills"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <SectionHeading eyebrow="02 / THE TOOLKIT" note="Always learning. Never collecting tools just to collect them.">
            My toolkit<span className="heading-period">.</span>
          </SectionHeading>
          {portfolio.skills.length ? (
            <div className="skills-stage">
              <div className="skills-orbit orbit-outer" />
              <div className="skills-orbit orbit-inner" />
              <div className="skills-center"><Code2 size={26} /><span>TOOLKIT</span></div>
              {portfolio.skills.map((skill, index) => {
                const angle = (index / portfolio.skills.length) * Math.PI * 2 - Math.PI / 2;
                const radius = index % 2 === 0 ? 42 : 29;
                return (
                  <motion.div
                    className={`skill-node skill-node-${index % 5}`}
                    key={skill.name}
                    style={{ left: `${50 + Math.cos(angle) * radius}%`, top: `${50 + Math.sin(angle) * radius}%` }}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: reduceMotion ? 0 : index * 0.08 }}
                  >
                    <span className="skill-dot" />{skill.name}
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="toolkit-placeholder glass-card">
              <div className="toolkit-symbol"><Code2 size={22} /></div>
              <div><p className="card-label">YOUR SKILLS GO HERE</p><h3>Add the tools you actually use.</h3><p>List your languages, frameworks, and tools in <code>src/data/portfolio.js</code>.</p></div>
              <span className="toolkit-count">— / —</span>
            </div>
          )}
          <div className="skills-footnote"><span className="tiny-spark">✳</span> Deliberately keeping this list honest.</div>
        </motion.section>

        <motion.section
          className="projects section-wrap section-block"
          id="projects"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.65 }}
        >
          <SectionHeading eyebrow="03 / SELECTED WORK" note="Small experiments count. So do the lessons.">
            Things I&apos;ve built<br />(and debugged at 2 AM)
          </SectionHeading>
          {portfolio.projects.length ? (
            <div className="project-grid">
              {portfolio.projects.map((project, index) => (
                <ProjectCard key={`${project.name}-${index}`} project={project} index={index} reduceMotion={reduceMotion} />
              ))}
            </div>
          ) : (
            <EmptyState>Add your projects in <code>src/data/portfolio.js</code> — no placeholders pretending to be real work.</EmptyState>
          )}
        </motion.section>

        <motion.section
          className="journey section-wrap section-block"
          id="journey"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.65 }}
        >
          <SectionHeading eyebrow="04 / THE JOURNEY" note="In progress — and happy that way.">
            Learning as I go<span className="heading-period">.</span>
          </SectionHeading>
          <div className="timeline">
            <motion.div
              className="timeline-entry"
              initial={reduceMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="timeline-marker"><GraduationCap size={16} /></div>
              <div className="timeline-content glass-card">
                <div className="timeline-meta"><span>EDUCATION</span><span className="timeline-year">{portfolio.education.graduationYear}</span></div>
                <h3>{portfolio.education.degree}</h3>
                <p>{portfolio.education.institution}</p>
              </div>
            </motion.div>
            {portfolio.achievements.map((achievement, index) => (
              <motion.div
                className="timeline-entry"
                key={`${achievement.title}-${index}`}
                initial={reduceMotion ? false : { opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
              >
                <div className="timeline-marker"><Sparkles size={15} /></div>
                <div className="timeline-content glass-card">
                  <div className="timeline-meta"><span>{achievement.type || 'MILESTONE'}</span><span className="timeline-year">{achievement.year || ''}</span></div>
                  <h3>{achievement.title}</h3>
                  {achievement.description && <p>{achievement.description}</p>}
                </div>
              </motion.div>
            ))}
            {!portfolio.achievements.length && <p className="timeline-hint">Add achievements or certifications to this timeline in your portfolio data file.</p>}
          </div>
        </motion.section>

        <motion.section
          className="contact section-wrap section-block"
          id="contact"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <div className="contact-card">
            <div className="contact-glow" />
            <span className="eyebrow">05 / YOUR MOVE</span>
            <h2>Let&apos;s build<br /><span className="gradient-text">something together.</span></h2>
            <p>Have an idea, a question, or just want to talk about where tech meets business? My inbox is open.</p>
            {portfolio.links.email ? (
              <a className="button button-primary" href={`mailto:${portfolio.links.email}`}>Say hello <ArrowUpRight size={16} /></a>
            ) : (
              <span className="button button-disabled"><Mail size={16} /> Add your email in portfolio.js</span>
            )}
            <div className="contact-socials">
              <SocialLink href={portfolio.links.github} label="GitHub"><Github size={15} /></SocialLink>
              <SocialLink href={portfolio.links.linkedin} label="LinkedIn"><Linkedin size={15} /></SocialLink>
              {portfolio.links.resume && (
                <SocialLink href={portfolio.links.resume} label="Resume">
                  <Download size={15} />
                </SocialLink>
              )}
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-brand" href="#home">ronak<span>gupta</span><b>.</b></a>
        <p>Made with intention <span>·</span> {new Date().getFullYear()}</p>
        <a className="back-top" href="#home">Back to top <ArrowUpRight size={13} /></a>
      </footer>
    </div>
  );
}

function ProjectCard({ project, index, reduceMotion }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (event) => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const bounds = cardRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setTilt({
      x: ((event.clientY - bounds.top) / bounds.height - 0.5) * -7,
      y: ((event.clientX - bounds.left) / bounds.width - 0.5) * 7,
    });
  };
  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.article
      ref={cardRef}
      className={`project-card project-card-${index % 3}`}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      style={{ rotateX: tilt.x, rotateY: tilt.y, transformPerspective: 900 }}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.1 }}
    >
      <div className="project-art" aria-hidden="true">
        <div className="art-grid" />
        <div className="art-window"><span /><span /><span /><i>{project.name}</i></div>
        <span className="project-number">0{index + 1}</span>
      </div>
      <div className="project-info">
        <div className="project-title-line"><h3>{project.name}</h3>{project.link && <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><ArrowUpRight size={17} /></a>}</div>
        <p>{project.description}</p>
        <div className="project-tech">
          {(project.tech || []).map((tech) => <span key={tech}>{tech}</span>)}
        </div>
      </div>
    </motion.article>
  );
}

export default App;
