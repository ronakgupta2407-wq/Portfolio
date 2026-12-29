import { useEffect, useRef } from 'react';
import { getPaletteConfig } from '../data/palettes.js';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgba(rgb, alpha) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

/**
 * Interactive 3D Fibonacci particle sphere with tilted orbital rings
 * rendered on high-DPI canvas — continuously animated and palette-synced.
 */
export default function HeroMotionOrb({ palette = 'crimson', reduceMotion }) {
  const canvasRef = useRef(null);
  const colorRef = useRef({
    accent: hexToRgb(getPaletteConfig(palette).swatch),
    chrome: hexToRgb(getPaletteConfig(palette).secondary),
  });

  useEffect(() => {
    const cfg = getPaletteConfig(palette);
    colorRef.current = {
      targetAccent: hexToRgb(cfg.swatch),
      targetChrome: hexToRgb(cfg.secondary),
      accent: colorRef.current.accent || hexToRgb(cfg.swatch),
      chrome: colorRef.current.chrome || hexToRgb(cfg.secondary),
    };
  }, [palette]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    // Generate evenly distributed 3D points on a unit sphere (Fibonacci lattice)
    const POINT_COUNT = 160;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < POINT_COUNT; i += 1) {
      const y = 1 - (i / (POINT_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        size: i % 11 === 0 ? 2.4 : 1.35,
        accent: i % 7 === 0,
      });
    }

    // Three tilted orbital rings with travelling light pulses
    const rings = [
      { radius: 1.24, tiltX: 1.12, tiltZ: 0.35, speed: 0.55, phase: 0.2, accent: true },
      { radius: 1.38, tiltX: -0.95, tiltZ: 0.78, speed: -0.38, phase: 2.1, accent: false },
      { radius: 1.08, tiltX: 0.45, tiltZ: -1.1, speed: 0.72, phase: 4.4, accent: true },
    ];

    let width = 0;
    let height = 0;
    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const lerpRgb = (current, target, t) => {
      if (!target) return;
      current[0] += (target[0] - current[0]) * t;
      current[1] += (target[1] - current[1]) * t;
      current[2] += (target[2] - current[2]) * t;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 260);
      height = Math.max(rect.height, 260);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rotatePoint = (x, y, z, rx, ry, rz) => {
      // Rotate Y
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x1 = x * cy + z * sy;
      const z1 = -x * sy + z * cy;
      // Rotate X
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;
      // Rotate Z
      if (rz) {
        const cz = Math.cos(rz);
        const sz = Math.sin(rz);
        return {
          x: x1 * cz - y2 * sz,
          y: x1 * sz + y2 * cz,
          z: z2,
        };
      }
      return { x: x1, y: y2, z: z2 };
    };

    const render = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!reduceMotion) {
        elapsed += dt;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
      }

      lerpRgb(colorRef.current.accent, colorRef.current.targetAccent, 0.07);
      lerpRgb(colorRef.current.chrome, colorRef.current.targetChrome, 0.07);
      const accent = colorRef.current.accent.map(Math.round);
      const chrome = colorRef.current.chrome.map(Math.round);

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseRadius = Math.min(width, height) * 0.31;
      const perspective = 3.2;

      // 1. Soft atmospheric core glow
      const breathe = 1 + Math.sin(elapsed * 1.15) * 0.06;
      const coreGrad = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        baseRadius * 1.48 * breathe,
      );
      coreGrad.addColorStop(0, rgba(accent, 0.18));
      coreGrad.addColorStop(0.45, rgba(accent, 0.06));
      coreGrad.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Orbital rings with travelling pulse nodes
      rings.forEach((ring) => {
        const segments = 96;
        ctx.beginPath();
        let pulsePt = null;
        const pulseAngle = (elapsed * ring.speed + ring.phase) % (Math.PI * 2);

        for (let s = 0; s <= segments; s += 1) {
          const a = (s / segments) * Math.PI * 2;
          const p = rotatePoint(
            Math.cos(a) * ring.radius,
            0,
            Math.sin(a) * ring.radius,
            ring.tiltX + pointer.y * 0.25,
            elapsed * 0.12 + pointer.x * 0.3,
            ring.tiltZ,
          );
          const scale = perspective / (perspective - p.z * 0.55);
          const sx = cx + p.x * baseRadius * scale;
          const sy = cy + p.y * baseRadius * scale;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }

        ctx.strokeStyle = ring.accent ? rgba(accent, 0.32) : rgba(chrome, 0.16);
        ctx.lineWidth = ring.accent ? 1.1 : 0.85;
        ctx.stroke();

        // Travelling light bead
        const pp = rotatePoint(
          Math.cos(pulseAngle) * ring.radius,
          0,
          Math.sin(pulseAngle) * ring.radius,
          ring.tiltX + pointer.y * 0.25,
          elapsed * 0.12 + pointer.x * 0.3,
          ring.tiltZ,
        );
        const pScale = perspective / (perspective - pp.z * 0.55);
        pulsePt = {
          x: cx + pp.x * baseRadius * pScale,
          y: cy + pp.y * baseRadius * pScale,
          z: pp.z,
        };

        const beadGrad = ctx.createRadialGradient(
          pulsePt.x,
          pulsePt.y,
          0,
          pulsePt.x,
          pulsePt.y,
          12,
        );
        const beadColor = ring.accent ? accent : chrome;
        beadGrad.addColorStop(0, rgba(beadColor, 0.95));
        beadGrad.addColorStop(0.4, rgba(beadColor, 0.35));
        beadGrad.addColorStop(1, rgba(beadColor, 0));
        ctx.fillStyle = beadGrad;
        ctx.beginPath();
        ctx.arc(pulsePt.x, pulsePt.y, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(pulsePt.x, pulsePt.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Project & depth-sort Fibonacci sphere particles
      const rotY = elapsed * 0.28 + pointer.x * 0.65;
      const rotX = Math.sin(elapsed * 0.21) * 0.22 - pointer.y * 0.45;
      const projected = points.map((pt) => {
        const wave = 1 + Math.sin(elapsed * 1.4 + pt.y * 4.2 + pt.x * 2.5) * 0.035;
        const r = rotatePoint(pt.x * wave, pt.y * wave, pt.z * wave, rotX, rotY, 0);
        const scale = perspective / (perspective - r.z * 0.72);
        return {
          x: cx + r.x * baseRadius * scale,
          y: cy + r.y * baseRadius * scale,
          z: r.z,
          scale,
          size: pt.size,
          accent: pt.accent,
        };
      });

      // Delicate geodesic links between nearby front-facing vertices
      const maxDist = baseRadius * 0.42;
      ctx.lineWidth = 0.6;
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.z < -0.25) continue;
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          if (b.z < -0.25) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const fade = (1 - dist / maxDist) * Math.min(1, (a.z + b.z + 1.2) * 0.28);
            const useAccent = a.accent || b.accent;
            ctx.strokeStyle = useAccent
              ? rgba(accent, fade * 0.36)
              : rgba(chrome, fade * 0.2);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw back-to-front nodes
      projected.sort((a, b) => a.z - b.z);
      projected.forEach((pt) => {
        const depthAlpha = Math.max(0.18, Math.min(1, (pt.z + 1.15) * 0.52));
        const radius = pt.size * pt.scale * 0.92;
        if (pt.accent && pt.z > 0.15) {
          ctx.fillStyle = rgba(accent, depthAlpha * 0.28);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = pt.accent
          ? rgba(accent, depthAlpha)
          : rgba(chrome, depthAlpha * 0.9);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handlePointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    resize();
    render(performance.now());

    window.addEventListener('resize', resize, { passive: true });
    canvas.addEventListener('pointermove', handlePointer, { passive: true });
    canvas.addEventListener('pointerleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointer);
      canvas.removeEventListener('pointerleave', handleLeave);
    };
  }, [reduceMotion]);

  return (
    <div className="hero-orb-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="hero-orb-canvas" />
      <div className="hero-orb-ring-label">
        <span>INTERACTIVE 3D</span>
        <span>·</span>
        <span>MOVE CURSOR</span>
      </div>
    </div>
  );
}
