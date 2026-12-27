import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor({ reduceMotion }) {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return undefined;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      if (!target) {
        setHovering(false);
        setLabel('');
        return;
      }
      setHovering(true);
      setLabel(target.getAttribute('data-cursor') || '');
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver);
    document.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleOver);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [mouseX, mouseY, reduceMotion, visible]);

  if (reduceMotion) return null;

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: visible && !label ? 1 : 0,
        }}
        aria-hidden="true"
      />
      <motion.div
        className={`cursor-ring${hovering ? ' is-hover' : ''}${label ? ' has-label' : ''}`}
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
        aria-hidden="true"
      >
        {label && <span>{label}</span>}
      </motion.div>
    </>
  );
}
