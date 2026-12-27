import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Download,
  FileText,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Package,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { GitHubLogo, LinkedInLogo } from './BrandIcons.jsx';
import {
  MagneticWrap,
  MaskReveal,
  ParallaxShift,
  ScrollScrubText,
} from './MotionPrimitives.jsx';
import { PALETTES } from '../data/palettes.js';

function getMailHref(email) {
  if (!email) return '';
  return email.startsWith('mailto:') ? email : `mailto:${email}`;
}

function getRawEmail(email) {
  if (!email) return '';
  return email.replace(/^mailto:/i, '');
}

function formatGraduationYear(value) {
  if (!value || /^\[.*\]$/.test(value.trim())) return 'In progress';
  return value;
}

/**
 * Interactive radial chrome spotlight tracking mouse position on machined dark cards.
 */
function SpotlightCard({ children, className = '', ...rest }) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      className={`spotlight-card ${className}`}
      onPointerMove={handleMove}
      {...rest}
    >
      {children}
    </div>
  );
}

function SectionHeader({ index, eyebrow, title, accent, note, reduceMotion }) {
  return (
    <header className="section-head">
      <div className="section-head-meta">
        <span className="section-index">{index}</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-eyebrow">{eyebrow}</span>
      </div>
      <div className="section-head-row">
        <MaskReveal reduceMotion={reduceMotion}>
          <h2 className="section-title">
            {title}
            {accent && <em className="serif-italic accent-text"> {accent}</em>}
          </h2>
        </MaskReveal>
        {note && <p className="section-note">{note}</p>}
      </div>
    </header>
  );
}

export function AboutSection({ portfolio, reduceMotion }) {
  const principles = [
    {
      idx: '01',
      title: 'Precision Architecture',
      detail: 'Clean systems thinking from component state and performance up to deployment.',
    },
    {
      idx: '02',
      title: 'Business Fluency',
      detail: 'Evaluating every feature through real user impact, trade-offs, and clarity.',
    },
    {
      idx: '03',
      title: 'Anti-Template Craft',
      detail: 'Subtle canvas motion, deliberate typography, and sharp dark-room contrast.',
    },
  ];

  return (
    <section className="section-wrap section-space" id="about">
      <SectionHeader
        index="01"
        eyebrow="PROFILE"
        title="Engineered with"
        accent="conviction."
        note="Curiosity starts the build; discipline ships it."
        reduceMotion={reduceMotion}
      />

      <div className="about-grid">
        <div>
          <ScrollScrubText
            text="I care about the decisions beneath the pixels: why the product exists, how cleanly it scales, and whether it feels unmistakably crafted."
            highlightWords={['decisions', 'scales', 'crafted']}
            className="about-manifesto"
            reduceMotion={reduceMotion}
          />

          <div className="principles-grid">
            {principles.map((item, i) => (
              <motion.div
                key={item.idx}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: reduceMotion ? 0 : i * 0.08 }}
              >
                <SpotlightCard className="principle-card">
                  <span className="principle-idx">{item.idx}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        <ParallaxShift offset={28} reduceMotion={reduceMotion}>
          <SpotlightCard className="spec-card">
            <div className="spec-card-head">
              <span className="spec-badge">
                <GraduationCap size={14} />
                <span>ACADEMIC RECORD</span>
              </span>
              <span className="spec-code">MITS // CSBS</span>
            </div>

            <div className="spec-card-body">
              <h3>{portfolio.education.degree}</h3>
              <p>{portfolio.education.institution}</p>
            </div>

            <dl className="spec-grid">
              <div>
                <dt>Timeline</dt>
                <dd>{formatGraduationYear(portfolio.education.graduationYear)}</dd>
              </div>
              <div>
                <dt>Base</dt>
                <dd>Gwalior, India</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>CS &amp; Business Systems</dd>
              </div>
              <div>
                <dt>Pipeline</dt>
                <dd className="spec-online">
                  <span className="status-pulse" />
                  <span>Auto-deployed</span>
                </dd>
              </div>
            </dl>
          </SpotlightCard>
        </ParallaxShift>
      </div>
    </section>
  );
}

export function ToolkitSection({ portfolio, reduceMotion }) {
  const skills = (portfolio.skills || []).map((skill) =>
    typeof skill === 'string' ? { name: skill, category: 'Core' } : skill,
  );

  const slots = [
    { num: '01', name: 'Languages', detail: 'Core programming languages & problem-solving stack' },
    { num: '02', name: 'Frontend & Motion', detail: 'React, motion systems, canvas effects, and responsive interfaces' },
    { num: '03', name: 'Backend & Data', detail: 'APIs, databases, and scalable architecture' },
    { num: '04', name: 'DevOps & Tooling', detail: 'Git, CI/CD workflows, automated linting & builds' },
  ];

  return (
    <section className="section-wrap section-space" id="skills">
      <SectionHeader
        index="02"
        eyebrow="TOOLKIT"
        title="Instruments of"
        accent="execution."
        note="Only tools earned through building — never padded."
        reduceMotion={reduceMotion}
      />

      {skills.length > 0 ? (
        <div className="bento-skills">
          {skills.map((skill, idx) => (
            <motion.div
              key={`${skill.name}-${idx}`}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : (idx % 6) * 0.05 }}
            >
              <SpotlightCard className="skill-tile" data-cursor="SKILL">
                <div className="skill-tile-top">
                  <span className="skill-idx">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="skill-cat">{skill.category || 'Core'}</span>
                </div>
                <strong className="skill-name">{skill.name}</strong>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      ) : (
        <SpotlightCard className="module-index">
          <div className="module-index-head">
            <span className="spec-badge">
              <Layers size={14} />
              <span>INDEX INITIALIZED — READY FOR ENTRIES</span>
            </span>
            <span className="spec-code">00 / 04 GROUPS</span>
          </div>
          <div className="module-rows">
            {slots.map((slot, idx) => (
              <motion.div
                key={slot.num}
                className="module-row"
                initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : idx * 0.06 }}
              >
                <span className="module-num">{slot.num}</span>
                <strong>{slot.name}</strong>
                <span className="module-detail">{slot.detail}</span>
                <span className="module-pill">Pending</span>
              </motion.div>
            ))}
          </div>
        </SpotlightCard>
      )}
    </section>
  );
}

export function ProjectsSection({ portfolio, reduceMotion }) {
  const projects = portfolio.projects || [];

  const reserved = [
    {
      code: 'CASE // 01',
      title: 'Flagship System',
      description: 'Reserved for your primary engineering build, architecture highlights, and live deployment URL.',
    },
    {
      code: 'CASE // 02',
      title: 'Interactive Experiment',
      description: 'Ready for a technical prototype, product sprint, or open-source repository.',
    },
  ];

  return (
    <section className="section-wrap section-space" id="projects">
      <SectionHeader
        index="03"
        eyebrow="SELECTED WORK"
        title="Crafted builds,"
        accent="zero fluff."
        note="Real projects only — no fake demos pretending to be shipped."
        reduceMotion={reduceMotion}
      />

      {projects.length > 0 ? (
        <div className="work-grid">
          {projects.map((project, index) => (
            <ProjectTile
              key={`${project.name}-${index}`}
              project={project}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      ) : (
        <div className="work-grid">
          {reserved.map((slot, index) => (
            <ParallaxShift
              key={slot.code}
              offset={index % 2 === 0 ? 16 : 34}
              reduceMotion={reduceMotion}
            >
              <motion.article
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: reduceMotion ? 0 : index * 0.1 }}
              >
                <SpotlightCard className="work-card is-reserved">
                  <div className="work-visual" aria-hidden="true">
                    <div className="work-grid-overlay" />
                    <span className="work-code">{slot.code}</span>
                    <div className="work-reticle" />
                    <div className="work-visual-foot">
                      <span>SLOT READY</span>
                      <span>AWAITING DETAILS</span>
                    </div>
                  </div>
                  <div className="work-body">
                    <div className="work-title-row">
                      <h3>{slot.title}</h3>
                      <span className="work-idx">0{index + 1}</span>
                    </div>
                    <p>{slot.description}</p>
                  </div>
                </SpotlightCard>
              </motion.article>
            </ParallaxShift>
          ))}
        </div>
      )}
    </section>
  );
}

function ProjectTile({ project, index, reduceMotion }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const targetUrl = project.link || project.demo || project.github || '';
  const isFeatured = Boolean(project.featured);

  const handleMove = (e) => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTilt({
      x: ((e.clientY - rect.top) / rect.height - 0.5) * (isFeatured ? -2.2 : -5),
      y: ((e.clientX - rect.left) / rect.width - 0.5) * (isFeatured ? 2.2 : 5),
    });
  };

  return (
    <ParallaxShift
      offset={isFeatured ? 16 : index % 2 === 0 ? 14 : 30}
      reduceMotion={reduceMotion}
      className={isFeatured ? 'work-span-full' : undefined}
    >
      <motion.article
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ rotateX: tilt.x, rotateY: tilt.y, transformPerspective: 1000 }}
        initial={reduceMotion ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, delay: reduceMotion ? 0 : index * 0.08 }}
      >
        <SpotlightCard
          className={`work-card${isFeatured ? ' is-featured' : ''}`}
          data-cursor={targetUrl ? 'OPEN' : 'CASE'}
        >
          <div className="work-visual" aria-hidden="true">
            <div className="work-grid-overlay" />
            <div className="work-visual-top">
              <span className="work-code">CASE // 0{index + 1}</span>
              <div className="work-badges">
                {project.status && <span className="work-status-pill">{project.status}</span>}
                {project.category && <span className="work-category">{project.category}</span>}
              </div>
            </div>

            {project.visual === 'contextiq' ? (
              <div className="contextiq-preview">
                <div className="if-node if-router">
                  <Sparkles size={13} />
                  <span>Query Router · Vercel / Render</span>
                </div>
                <div className="if-split-lines" aria-hidden="true">
                  <span />
                  <span />
                </div>
                <div className="if-branches">
                  <div className="if-branch">
                    <FileText size={15} />
                    <strong>RAG Pipeline</strong>
                    <span>Docs → Embeddings → Gemini</span>
                  </div>
                  <div className="if-branch">
                    <Database size={15} />
                    <strong>Text-to-SQL</strong>
                    <span>Natural Language → SQL → Charts</span>
                  </div>
                </div>
                <div className="if-node if-output">
                  <span>Unified Answer &amp; Visual Insights</span>
                </div>
              </div>
            ) : isFeatured && project.modules?.length ? (
              <div className="scanpay-preview">
                <div className="scanpay-qr-chip">
                  <QrCode size={42} strokeWidth={1.35} />
                  <span>EXIT QR PASS</span>
                </div>
                <div className="scanpay-status-pair">
                  <span className="scanpay-badge is-valid">
                    <ShieldCheck size={14} /> VERIFIED
                  </span>
                  <span className="scanpay-badge is-flagged">
                    <ShieldAlert size={14} /> FLAGGED
                  </span>
                </div>
              </div>
            ) : (
              <span className="work-monogram">{project.name.slice(0, 2).toUpperCase()}</span>
            )}

            <div className="work-visual-foot">
              <span>{project.visual === 'contextiq' ? 'DUAL-PIPELINE ARCHITECTURE' : project.year || 'FULL-STACK ARCHITECTURE'}</span>
              <span>{project.modules ? `${project.modules.length} ${project.visual === 'contextiq' ? 'COMPONENTS' : 'ROLE MODULES'}` : '↗'}</span>
            </div>
          </div>

          <div className="work-body">
            <div className="work-title-row">
              <div>
                <h3>{project.name}</h3>
                {project.subtitle && <p className="work-subtitle">{project.subtitle}</p>}
              </div>
              {targetUrl ? (
                <a
                  className="work-link"
                  href={targetUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.name}`}
                >
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <span className="work-idx">0{index + 1}</span>
              )}
            </div>

            <p className="work-desc">{project.description}</p>

            {project.statusNote && (
              <p className="work-status-note">
                <span className="status-note-dot" aria-hidden="true" />
                <span>{project.statusNote}</span>
              </p>
            )}

            {project.modules?.length > 0 && (
              <div className="work-modules">
                {project.modules.map((mod, modIdx) => (
                  <div className="work-module-item" key={mod.role}>
                    <span className="work-module-num">0{modIdx + 1}</span>
                    <h4>{mod.role}</h4>
                    <p>{mod.summary}</p>
                  </div>
                ))}
              </div>
            )}

            {(project.tech || []).length > 0 && (
              <div className="work-tags">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            )}

            {(project.github || project.demo) && (
              <div className="work-actions">
                {project.github && (
                  <a
                    className="social-pill social-github"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="REPO"
                  >
                    <GitHubLogo size={16} />
                    <span>View repository</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
                {project.demo && (
                  <a
                    className="social-pill"
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="LIVE"
                  >
                    <Globe size={14} />
                    <span>Live demo</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            )}
          </div>
        </SpotlightCard>
      </motion.article>
    </ParallaxShift>
  );
}

export function PipelineSection({ reduceMotion }) {
  const stages = [
    { icon: GitBranch, step: '01', name: 'Push to main', detail: 'GitHub Actions trigger' },
    { icon: Package, step: '02', name: 'npm ci', detail: 'Deterministic install' },
    { icon: ShieldCheck, step: '03', name: 'ESLint Check', detail: 'Zero-warning gate' },
    { icon: Zap, step: '04', name: 'Vite Build', detail: 'Optimized dist bundle' },
    { icon: Globe, step: '05', name: 'GitHub Pages', detail: 'Automated live deploy' },
  ];

  return (
    <section className="section-wrap section-space" id="pipeline">
      <SectionHeader
        index="04"
        eyebrow="AUTOMATED DELIVERY"
        title="Continuous"
        accent="deployment."
        note="Every push to main runs through automated checks before going live."
        reduceMotion={reduceMotion}
      />

      <SpotlightCard className="pipeline-shell">
        <div className="pipeline-header">
          <div className="pipeline-status">
            <CheckCircle2 size={15} />
            <span>GITHUB ACTIONS · WORKFLOW ACTIVE</span>
          </div>
          <span className="pipeline-file">.github/workflows/deploy.yml</span>
        </div>

        <div className="pipeline-flow">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.step}
                className="pipeline-node"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: reduceMotion ? 0 : idx * 0.08 }}
              >
                <div className="pipeline-node-top">
                  <span className="pipeline-icon">
                    <Icon size={16} />
                  </span>
                  <span className="pipeline-step">{stage.step}</span>
                </div>
                <h3>{stage.name}</h3>
                <p>{stage.detail}</p>
                {idx < stages.length - 1 && (
                  <span className="pipeline-connector" aria-hidden="true">
                    <i />
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="pipeline-foot">
          <span>Branch: <strong>main</strong></span>
          <span>Runtime: <strong>Node 20 · Ubuntu</strong></span>
          <span>Concurrency: <strong>Cancel-in-progress</strong></span>
        </div>
      </SpotlightCard>
    </section>
  );
}

export function JourneySection({ portfolio, reduceMotion }) {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScale = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.2 });

  const entries = [
    {
      type: 'EDUCATION',
      year: formatGraduationYear(portfolio.education.graduationYear),
      title: portfolio.education.degree,
      description: portfolio.education.institution,
      icon: 'edu',
    },
    ...(portfolio.achievements || []).map((item) => ({
      type: item.type || 'MILESTONE',
      year: item.year || '',
      title: item.title,
      description: item.description,
      icon: 'spark',
    })),
  ];

  return (
    <section className="section-wrap section-space" id="journey">
      <SectionHeader
        index="05"
        eyebrow="JOURNEY"
        title="Always"
        accent="evolving."
        note="Tracking education, milestones, and technical depth over time."
        reduceMotion={reduceMotion}
      />

      <div ref={timelineRef} className="timeline-wrap">
        <div className="timeline-spine-track" aria-hidden="true">
          <motion.div
            className="timeline-spine-fill"
            style={{ scaleY: reduceMotion ? 1 : spineScale }}
          />
        </div>

        <div className="timeline-list">
          {entries.map((entry, idx) => (
            <motion.article
              key={`${entry.title}-${idx}`}
              className="timeline-item"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: reduceMotion ? 0 : idx * 0.08 }}
            >
              <span className="timeline-node" aria-hidden="true">
                {entry.icon === 'edu' ? <GraduationCap size={14} /> : <Sparkles size={13} />}
              </span>
              <SpotlightCard className="timeline-card">
                <div className="timeline-head">
                  <span className="timeline-type">{entry.type}</span>
                  <span className="timeline-year">{entry.year}</span>
                </div>
                <h3>{entry.title}</h3>
                {entry.description && <p>{entry.description}</p>}
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ portfolio, palette, onSelectPalette, reduceMotion }) {
  const [copied, setCopied] = useState(false);
  const rawEmail = getRawEmail(portfolio.links.email);
  const mailHref = getMailHref(portfolio.links.email);

  const handleCopy = async () => {
    if (!rawEmail) return;
    try {
      await navigator.clipboard.writeText(rawEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts.
    }
  };

  return (
    <section className="section-wrap section-space contact-space" id="contact">
      <SpotlightCard className="contact-panel">
        <div className="section-head-meta">
          <span className="section-index">06</span>
          <span className="section-rule" aria-hidden="true" />
          <span className="section-eyebrow">CONTACT</span>
        </div>

        <MaskReveal reduceMotion={reduceMotion}>
          <h2 className="contact-title">
            Let&apos;s build something
            <br />
            <em className="serif-italic accent-text">unforgettable.</em>
          </h2>
        </MaskReveal>

        <p className="contact-desc">
          Available for internships, ambitious collaborations, and conversations
          where engineering precision meets real business value.
        </p>

        <div className="contact-actions">
          {mailHref ? (
            <>
              <MagneticWrap reduceMotion={reduceMotion}>
                <a className="btn btn-primary btn-lg" href={mailHref} data-cursor="MAIL">
                  <span>Send an email</span>
                  <ArrowUpRight size={17} />
                </a>
              </MagneticWrap>
              <button
                type="button"
                className="btn btn-ghost btn-lg"
                onClick={handleCopy}
                data-cursor="COPY"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Copied' : rawEmail}</span>
              </button>
            </>
          ) : (
            <div className="contact-pending">
              <Mail size={15} />
              <span>Direct email &amp; socials will go live once you share your details.</span>
            </div>
          )}
        </div>

        <div className="contact-foot">
          <div className="contact-socials">
            {portfolio.links.github && (
              <a className="social-pill social-github" href={portfolio.links.github} target="_blank" rel="noreferrer">
                <GitHubLogo size={17} /><span>GitHub</span><ArrowUpRight size={12} />
              </a>
            )}
            {portfolio.links.linkedin && (
              <a className="social-pill social-linkedin" href={portfolio.links.linkedin} target="_blank" rel="noreferrer">
                <LinkedInLogo size={17} /><span>LinkedIn</span><ArrowUpRight size={12} />
              </a>
            )}
            {portfolio.links.resume && (
              <a className="social-pill" href={portfolio.links.resume} target="_blank" rel="noreferrer">
                <Download size={14} /><span>Resume</span><ArrowUpRight size={12} />
              </a>
            )}
          </div>

          <div className="palette-bar" role="group" aria-label="Dark accent palette">
            <span className="palette-bar-label">ACCENT</span>
            {PALETTES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPalette(item.id)}
                className={`palette-chip${palette === item.id ? ' is-active' : ''}`}
              >
                <span className="palette-chip-dot" style={{ background: item.swatch }} />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </SpotlightCard>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">
          Ronak <em>Gupta</em>
        </a>
        <p className="footer-meta">MITS Gwalior · Shipped via GitHub Actions</p>
        <a href="#home" className="footer-top" data-cursor="TOP">
          Back to top <ArrowUpRight size={13} />
        </a>
      </footer>
    </section>
  );
}
