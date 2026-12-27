import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const CODE_LINES = [
  'import { useState } from "react";',
  'function Checkout({ products }) {',
  '  const [cart, setCart] = useState([]);',
  '  const total = cart.reduce((sum, item) => sum + item.price, 0);',
  '  const { data } = await supabase.from("products").select("*");',
  '  const order = await createCheckoutSession(cart);',
  '  return <ProductList items={products} onAdd={addToCart} />;',
  '  const token = await readQrCode(cameraFrame);',
  '  const result = await verifyExitQr(token);',
  '  if (result.valid) return allowExit(result.orderId);',
  '  return denyExit("Payment could not be verified");',
  '  await supabase.from("orders").insert(order);',
  'export function ProductCard({ product }) {',
  '  return <button onClick={() => addToCart(product)}>Add</button>;',
  'git add src/',
  'git commit -m "improve checkout flow"',
  'git push origin main',
  'npm run lint && npm run build',
  'if (checksPassed) deployToPages();',
  'const response = await fetch("/api/products");',
  'const products = await response.json();',
  'export default function App() { return <Portfolio />; }',
];

const RAIN_GLYPHS = '01アイウエオカキクケコサシスセソタチツテト';
const FRAME_INTERVAL = 1000 / 30;
const FONT = '"JetBrains Mono", "Fira Code", monospace';

function randomGlyph() {
  return RAIN_GLYPHS[Math.floor(Math.random() * RAIN_GLYPHS.length)];
}

function getColumnCount(width) {
  if (width < 600) return 2;
  if (width < 960) return 4;
  return Math.min(8, Math.max(5, Math.ceil(width / 285)));
}

export default function HackerBackground({
  speed = 0.8,
  opacity = 0.2,
  color = '#00ff88',
  cyanColor = '#62e7ff',
}) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let columns = [];
    let rain = [];
    let animationFrame = 0;
    let previousFrame = 0;
    let lastDraw = 0;
    const staticFrame = Boolean(reduceMotion) || speed <= 0;

    const makeLine = (columnIndex, lineIndex, maxChars, revealed = true) => {
      const source = CODE_LINES[(lineIndex + columnIndex * 5) % CODE_LINES.length];
      const text = source.slice(0, maxChars);
      return {
        text,
        revealed: revealed ? text.length : 0,
        highlight: lineIndex % 9 === 4 || source.includes('verifyExitQr'),
      };
    };

    const draw = (now, delta) => {
      context.clearRect(0, 0, width, height);

      context.save();
      context.font = `10px ${FONT}`;
      context.textBaseline = 'middle';
      context.globalAlpha = 0.17;
      rain.forEach((drop) => {
        context.fillStyle = drop.highlight ? cyanColor : color;
        context.fillText(drop.glyph, drop.x, drop.y);
        if (!staticFrame) {
          drop.y += drop.velocity * delta * speed;
          drop.changeAfter -= delta;
          if (drop.changeAfter <= 0) {
            drop.glyph = randomGlyph();
            drop.changeAfter = 0.12 + Math.random() * 0.35;
          }
          if (drop.y > height + 20) {
            drop.y = -Math.random() * height * 0.35;
            drop.glyph = randomGlyph();
          }
        }
      });
      context.restore();

      const fontSize = width < 600 ? 9 : 10;
      const lineHeight = width < 600 ? 22 : 24;
      context.font = `${fontSize}px ${FONT}`;
      context.textBaseline = 'middle';
      context.shadowBlur = 5;

      columns.forEach((column) => {
        context.save();
        context.beginPath();
        context.rect(column.x, 0, column.width - 12, height);
        context.clip();

        column.rows.forEach((row, rowIndex) => {
          const y = rowIndex * lineHeight - column.offset;
          if (y < -lineHeight || y > height + lineHeight) return;

          const visibleText = row.text.slice(0, row.revealed);
          context.fillStyle = row.highlight ? cyanColor : color;
          context.shadowColor = row.highlight ? cyanColor : color;
          context.globalAlpha = row.highlight ? 0.72 : 0.58;
          context.fillText(visibleText, column.x + 10, y);

          if (rowIndex === column.rows.length - 1 && (staticFrame || Math.floor(now / 500) % 2 === 0)) {
            const cursorX = column.x + 10 + context.measureText(visibleText).width + 1;
            context.globalAlpha = 0.9;
            context.fillRect(cursorX, y - fontSize / 2, 1, fontSize);
          }
        });
        context.restore();
      });

      context.shadowBlur = 0;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width || window.innerWidth;
      height = bounds.height || window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = getColumnCount(width);
      const columnWidth = width / count;
      const rowCount = Math.ceil(height / (width < 600 ? 22 : 24)) + 2;
      columns = Array.from({ length: count }, (_, columnIndex) => {
        const x = columnIndex * columnWidth;
        const maxChars = Math.max(14, Math.floor((columnWidth - 28) / (width < 600 ? 5.5 : 6)));
        const rows = Array.from({ length: rowCount }, (_, rowIndex) =>
          makeLine(columnIndex, rowIndex + Math.floor(Math.random() * CODE_LINES.length), maxChars, staticFrame || rowIndex < rowCount - 1),
        );
        return {
          x,
          width: columnWidth,
          rows,
          offset: staticFrame ? 0 : Math.random() * (width < 600 ? 22 : 24),
          typeProgress: 0,
        };
      });

      const rainCount = Math.ceil(width / 34);
      rain = Array.from({ length: rainCount }, (_, index) => ({
        x: index * 34 + Math.random() * 12,
        y: Math.random() * height,
        velocity: 18 + Math.random() * 38,
        glyph: randomGlyph(),
        changeAfter: Math.random() * 0.4,
        highlight: Math.random() < 0.08,
      }));

      draw(performance.now(), 0);
    };

    const animate = (now) => {
      if (document.hidden) {
        animationFrame = 0;
        previousFrame = 0;
        return;
      }

      if (now - lastDraw >= FRAME_INTERVAL) {
        const delta = previousFrame ? Math.min((now - previousFrame) / 1000, 0.1) : 0;
        previousFrame = now;
        lastDraw = now;

        const lineHeight = width < 600 ? 22 : 24;
        columns.forEach((column, columnIndex) => {
          const currentLine = column.rows[column.rows.length - 1];
          column.typeProgress += delta * 23 * speed;
          currentLine.revealed = Math.min(currentLine.text.length, Math.floor(column.typeProgress));

          column.offset += delta * lineHeight * 0.55 * speed;
          if (column.offset >= lineHeight) {
            column.offset -= lineHeight;
            column.rows.shift();
            const nextIndex = Math.floor(now / FRAME_INTERVAL) + columnIndex;
            const maxChars = Math.max(14, Math.floor((column.width - 28) / (width < 600 ? 5.5 : 6)));
            column.rows.push(makeLine(columnIndex, nextIndex, maxChars, false));
            column.typeProgress = 0;
          }
        });

        draw(now, delta);
      }
      animationFrame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (staticFrame || document.hidden || animationFrame) return;
      previousFrame = 0;
      lastDraw = 0;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      previousFrame = 0;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    start();

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [color, cyanColor, opacity, reduceMotion, speed]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="hacker-background-canvas"
        style={{ opacity: Math.min(1, Math.max(0, opacity)) }}
        aria-hidden="true"
      />
      <div className="hacker-background-overlay" aria-hidden="true" />
    </>
  );
}
