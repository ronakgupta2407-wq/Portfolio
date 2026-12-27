import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Masked editorial line reveal triggered on scroll into view.
 */
export function MaskReveal({ children, delay = 0, className = '', reduceMotion }) {
  if (reduceMotion) return <div className={className}>{children}</div>;
  return (
    <div className={`mask-reveal ${className}`}>
      <motion.div
        initial={{ y: '108%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked vertical parallax wrapper for editorial cards and plates.
 */
export function ParallaxShift({ children, offset = 34, className = '', reduceMotion }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.2 });
  const y = useTransform(smoothProgress, [0, 1], reduceMotion ? [0, 0] : [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Word-by-word scroll-linked opacity reveal (editorial manifesto effect).
 */
export function ScrollScrubText({ text, highlightWords = [], className = '', reduceMotion }) {
  const containerRef = useRef(null);
  const words = text.split(' ');
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 86%', 'end 48%'],
  });

  if (reduceMotion) {
    return (
      <p className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,?!:;]/g, '').toLowerCase();
          const isHighlight = highlightWords.includes(clean);
          return (
            <span key={`${word}-${idx}`} className={isHighlight ? 'scrub-accent' : undefined}>
              {word}{' '}
            </span>
          );
        })}
      </p>
    );
  }

  return (
    <p ref={containerRef} className={`scrub-paragraph ${className}`}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        const clean = word.replace(/[.,?!:;]/g, '').toLowerCase();
        const isHighlight = highlightWords.includes(clean);
        return (
          <ScrubWord
            key={`${word}-${idx}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
            isHighlight={isHighlight}
          />
        );
      })}
    </p>
  );
}

function ScrubWord({ word, range, progress, isHighlight }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`scrub-word${isHighlight ? ' scrub-accent' : ''}`}
    >
      {word}{' '}
    </motion.span>
  );
}

/**
 * Subtle magnetic button interaction for primary CTAs.
 */
export function MagneticWrap({ children, strength = 0.22, className = '', reduceMotion }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <span
      ref={ref}
      className={`magnetic-wrap ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </span>
  );
}

/**
 * Continuous horizontal kinetic marquee ribbon with editorial typography.
 */
export function MarqueeBand({ items, reverse = false, reduceMotion }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="marquee-band" aria-hidden="true">
      <div
        className={`marquee-track${reverse ? ' is-reverse' : ''}${reduceMotion ? ' is-static' : ''}`}
      >
        {repeated.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            <span className="marquee-word">{item}</span>
            <span className="marquee-sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Fixed architectural vertical scroll progress rail on large screens.
 */
export function ScrollRail({ activeSection, sections }) {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 });

  return (
    <aside className="scroll-rail" aria-label="Section progress">
      <span className="scroll-rail-index">
        {String(Math.max(1, sections.findIndex((s) => s.id === activeSection) + 1)).padStart(2, '0')}
      </span>
      <div className="scroll-rail-track">
        <motion.div className="scroll-rail-fill" style={{ scaleY }} />
      </div>
      <div className="scroll-rail-dots">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`scroll-rail-dot${activeSection === section.id ? ' is-active' : ''}`}
            aria-label={`Jump to ${section.label}`}
            title={section.label}
          />
        ))}
      </div>
    </aside>
  );
}
