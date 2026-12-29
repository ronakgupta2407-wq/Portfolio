import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { GitHubLogo, LinkedInLogo } from './BrandIcons.jsx';
import { MagneticWrap } from './MotionPrimitives.jsx';
import HeroMotionOrb from './HeroMotionOrb.jsx';

const ROLES = [
  'Software Engineer',
  'Backend Developer',
  'Frontend Developer',
];

function getMailHref(email) {
  if (!email) return '';
  return email.startsWith('mailto:') ? email : `mailto:${email}`;
}

export default function Hero({ portfolio, loading, palette, reduceMotion }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollY } = useScroll();

  const copyY = useTransform(scrollY, [0, 720], reduceMotion ? [0, 0] : [0, 48]);
  const heroOpacity = useTransform(scrollY, [0, 620], reduceMotion ? [1, 1] : [1, 0.18]);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const mailHref = getMailHref(portfolio.links.email);
  const hasSocials = Boolean(portfolio.links.github || portfolio.links.linkedin || mailHref);
  const baseDelay = loading ? 0.12 : 0.04;

  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-meta-bar">
        <span className="hero-meta-item">
          <span className="status-pulse" />
          <span>OPEN TO OPPORTUNITIES</span>
        </span>
        <span className="hero-meta-sep" aria-hidden="true" />
        <span className="hero-meta-item">GWALIOR, INDIA</span>
      </div>

      <div className="hero-grid">
        <motion.div
          className="hero-content"
          style={{ y: copyY, opacity: heroOpacity }}
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: baseDelay, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            <span>RONAK GUPTA — CS &amp; BUSINESS SYSTEMS</span>
          </p>

          <h1 className="hero-title">
            <span className="hero-line">Software built</span>
            <span className="hero-line">
              to <em className="serif-italic">outlast</em> the
            </span>
            <span className="hero-line">
              <em className="serif-italic accent-text">ordinary.</em>
            </span>
          </h1>

          <p className="hero-description">
            Computer Science &amp; Business Systems undergraduate at MITS Gwalior —
            combining full-stack engineering, AI &amp; data analytics, and clean UI craft
            to build work that stands apart.
          </p>

          <div className="hero-role-row">
            <span className="role-prefix">Currently</span>
            <div className="role-window">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  className="role-text"
                  initial={reduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={reduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <div className="hero-actions">
            <MagneticWrap reduceMotion={reduceMotion}>
              <a className="btn btn-primary" href="#projects" data-cursor="EXPLORE">
                <span>Explore work</span>
                <ArrowDownRight size={16} />
              </a>
            </MagneticWrap>
            <MagneticWrap reduceMotion={reduceMotion}>
              <a className="btn btn-ghost" href="#contact" data-cursor="TALK">
                <span>Get in touch</span>
                <ArrowUpRight size={15} />
              </a>
            </MagneticWrap>
          </div>

          {hasSocials && (
            <div className="hero-socials">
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
              {mailHref && (
                <a className="social-pill" href={mailHref}>
                  <Mail size={14} /><span>Email</span><ArrowUpRight size={12} />
                </a>
              )}
            </div>
          )}
        </motion.div>

        <motion.div
          className="hero-orb-stage"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: baseDelay + 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroMotionOrb palette={palette} reduceMotion={reduceMotion} />
        </motion.div>
      </div>

      <div className="hero-bottom-bar">
        <a className="scroll-cue" href="#about">
          <span className="scroll-cue-line" />
          <span>SCROLL TO EXPLORE</span>
        </a>
      </div>
    </section>
  );
}
