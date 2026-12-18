import React, { useEffect, useRef } from 'react';
import styles from './FooterCta.module.scss';

interface FooterCtaProps {
  onGetApp: () => void;
}

interface PulseShape {
  cx: number;
  cy: number;
  radius: number;
  phase: number;
  speed: number;
  kind: 'diamond' | 'ring' | 'spark';
  rgb: string;
}

export const FooterCta: React.FC<FooterCtaProps> = ({ onGetApp }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId = 0;
    let time = 0;

    const shapes: PulseShape[] = [
      { cx: 0.11, cy: 0.28, radius: 34, phase: 0.2, speed: 0.9, kind: 'diamond', rgb: '186, 80, 232' },
      { cx: 0.12, cy: 0.62, radius: 42, phase: 1.8, speed: 0.75, kind: 'spark', rgb: '186, 80, 232' },
      { cx: 0.36, cy: 0.82, radius: 46, phase: 3.1, speed: 0.85, kind: 'ring', rgb: '233, 40, 109' },
      { cx: 0.51, cy: 0.68, radius: 52, phase: 0.9, speed: 0.7, kind: 'diamond', rgb: '233, 40, 109' },
      { cx: 0.71, cy: 0.26, radius: 36, phase: 2.4, speed: 0.95, kind: 'diamond', rgb: '242, 108, 39' },
      { cx: 0.89, cy: 0.42, radius: 44, phase: 4.0, speed: 0.8, kind: 'diamond', rgb: '234, 173, 36' },
      { cx: 0.91, cy: 0.72, radius: 38, phase: 1.3, speed: 0.9, kind: 'ring', rgb: '234, 173, 36' },
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const spacing = 10;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * spacing + 5;
          const y = row * spacing + 5;

          let bestRgb = '';
          let bestIntensity = 0;

          for (const shape of shapes) {
            const sx = shape.cx * width;
            const sy = shape.cy * height;
            const dx = x - sx;
            const dy = y - sy;
            const dist =
              shape.kind === 'diamond'
                ? Math.abs(dx) + Math.abs(dy)
                : Math.hypot(dx, dy);

            const pulse = Math.sin(time * shape.speed + shape.phase) * 0.5 + 0.5;
            const activeRadius = shape.radius * (0.75 + pulse * 0.35);

            if (shape.kind === 'ring' || shape.kind === 'diamond') {
              const band = Math.abs(dist - activeRadius * 0.72);
              if (band < 16) {
                const intensity = (1 - band / 16) * (0.28 + pulse * 0.45);
                if (intensity > bestIntensity) {
                  bestIntensity = intensity;
                  bestRgb = shape.rgb;
                }
              }
            } else if (dist < activeRadius) {
              const cross =
                Math.abs(dx) < 8 || Math.abs(dy) < 8
                  ? 1
                  : 0.35;
              const intensity =
                (1 - dist / activeRadius) * cross * (0.25 + pulse * 0.42);
              if (intensity > bestIntensity) {
                bestIntensity = intensity;
                bestRgb = shape.rgb;
              }
            }
          }

          if (bestIntensity > 0.06 && bestRgb) {
            ctx.fillStyle = `rgba(${bestRgb}, ${Math.min(bestIntensity, 0.75).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.35, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.048)';
            ctx.beginPath();
            ctx.arc(x, y, 1.05, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    resize();
    drawFrame();

    const handleResize = () => {
      resize();
      drawFrame();
    };
    window.addEventListener('resize', handleResize);

    if (!reduceMotion) {
      const loop = () => {
        time += 0.025;
        drawFrame();
        animationId = window.requestAnimationFrame(loop);
      };
      animationId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      className={styles['footer-cta']}
      aria-labelledby="footer-cta-title"
    >
      <canvas
        ref={canvasRef}
        className={styles['footer-cta__canvas']}
        aria-hidden="true"
      />

      <div className={styles['footer-cta__content']}>
        <h2 id="footer-cta-title" className={styles['footer-cta__title']}>
          Kỷ niệm khó quên tiếp theo của bạn đang chờ đón.
        </h2>

        <div className={styles['footer-cta__actions']}>
          <a
            href="#discover"
            className={`${styles['footer-cta__btn']} ${styles['footer-cta__btn--outline']}`}
          >
            Khám phá sự kiện
          </a>
          <button
            type="button"
            className={`${styles['footer-cta__btn']} ${styles['footer-cta__btn--subtle']}`}
            onClick={onGetApp}
          >
            Tải ứng dụng
          </button>
        </div>
      </div>
    </section>
  );
};
