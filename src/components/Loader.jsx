import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const BOOT_PHASES = [
  'Preparing interface',
  'Loading projects',
  'Ready',
];

export default function Loader({ onFinish, reduceMotion }) {
  const [progress, setProgress] = useState(reduceMotion ? 100 : 0);

  useEffect(() => {
    if (reduceMotion) {
      const t = window.setTimeout(onFinish, 100);
      return () => window.clearTimeout(t);
    }

    const duration = 900;
    const start = performance.now();
    let rafId = 0;
    let doneTimer = 0;

    const tick = (now) => {
      const raw = Math.min((now - start) / duration, 1);
      const eased = raw === 1 ? 1 : 1 - Math.pow(1 - raw, 3);
      setProgress(Math.min(100, Math.round(eased * 100)));

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        doneTimer = window.setTimeout(onFinish, 140);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
    };
  }, [onFinish, reduceMotion]);

  const phaseIndex = progress >= 100 ? 2 : progress >= 45 ? 1 : 0;

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1, pointerEvents: 'none' }}
      transition={{ duration: reduceMotion ? 0.1 : 0.65 }}
      aria-label="Loading portfolio"
      role="status"
    >
      <motion.div
        className="loader-shutter loader-shutter-top"
        exit={{ y: '-100%' }}
        transition={{ duration: reduceMotion ? 0.1 : 0.62, ease: [0.8, 0, 0.2, 1] }}
      />
      <motion.div
        className="loader-shutter loader-shutter-bottom"
        exit={{ y: '100%' }}
        transition={{ duration: reduceMotion ? 0.1 : 0.62, ease: [0.8, 0, 0.2, 1] }}
      />

      <motion.div
        className="loader-frame"
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: reduceMotion ? 0.1 : 0.24 }}
      >
        <div className="loader-header">
          <div className="loader-mark-wrap">
            <svg viewBox="0 0 40 40" className="loader-svg" aria-hidden="true">
              <motion.polygon
                points="20,2 37,11 37,29 20,38 3,29 3,11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduceMotion ? 0.1 : 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
              <text
                x="20"
                y="24"
                textAnchor="middle"
                className="loader-initials"
              >
                RG
              </text>
            </svg>
            <div>
              <p className="loader-title">RONAK GUPTA</p>
              <p className="loader-subtitle">PORTFOLIO // {new Date().getFullYear()}</p>
            </div>
          </div>

          <button type="button" className="loader-skip" onClick={onFinish}>
            <span>Skip</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div className="loader-center">
          <p className="loader-statement">
            Ronak <em>Gupta</em>
          </p>
          <div className="loader-digits">
            <span className="loader-num">{String(progress).padStart(3, '0')}</span>
            <span className="loader-pct">%</span>
          </div>
        </div>

        <div className="loader-foot">
          <div className="loader-bar">
            <div
              className="loader-bar-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="loader-status-row">
            <span>{BOOT_PHASES[phaseIndex]}</span>
            <span>MITS GWALIOR · CSBS</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
