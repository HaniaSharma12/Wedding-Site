import React, { useEffect, useRef } from 'react';
import { X, Sparkles } from 'lucide-react';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';

interface CelebrationOverlayProps {
  burstKey: number;
  showBanner: boolean;
  bannerMessage?: string;
  onDismissBanner: () => void;
}

interface CanvasParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  kind: 'spark' | 'petal' | 'heart' | 'confetti';
  gravity: number;
}

export const CelebrationOverlay: React.FC<CelebrationOverlayProps> = ({
  burstKey,
  showBanner,
  bannerMessage,
  onDismissBanner,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<CanvasParticle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (burstKey === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = [
      '#DCC8F0', // lavender
      '#F6DCE8', // blush
      '#C99B9B', // rose gold
      '#F6F0E4', // cream hydrangea
      '#8E1E2E', // deep red velvet rose
      '#B52B3E', // bright rose petal
      '#DCEBFA', // soft sky blue
      '#F7D89C', // warm golden starlight
    ];

    const spawnFirework = (cx: number, cy: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 2.2 + Math.random() * 5.4;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          alpha: 1,
          decay: 0.008 + Math.random() * 0.009,
          size: 2.2 + Math.random() * 3.2,
          color: palette[Math.floor(Math.random() * palette.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.14,
          kind: i % 8 === 0 ? 'heart' : 'spark',
          gravity: 0.055,
        });
      }
    };

    const spawnShower = (count: number) => {
      const w = window.innerWidth;
      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        const kind: CanvasParticle['kind'] =
          roll < 0.55 ? 'petal' : roll < 0.78 ? 'confetti' : 'heart';
        particlesRef.current.push({
          x: Math.random() * w,
          y: -20 - Math.random() * 240,
          vx: (Math.random() - 0.5) * 1.9,
          vy: 1.6 + Math.random() * 2.6,
          alpha: 0.96,
          decay: 0.0022 + Math.random() * 0.002,
          size: kind === 'petal' ? 7 + Math.random() * 7 : 5 + Math.random() * 5,
          color:
            kind === 'petal'
              ? Math.random() > 0.45
                ? '#981F31'
                : '#F6F0E4'
              : palette[Math.floor(Math.random() * palette.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.09,
          kind,
          gravity: 0.012,
        });
      }
    };

    const isMobile = window.innerWidth < 768;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Immediate opening bursts
    spawnFirework(w * 0.25, h * 0.34, isMobile ? 28 : 48);
    spawnFirework(w * 0.75, h * 0.32, isMobile ? 28 : 48);
    spawnShower(isMobile ? 40 : 75);

    const timers: number[] = [];
    timers.push(
      window.setTimeout(() => spawnFirework(w * 0.5, h * 0.25, isMobile ? 36 : 62), 380),
      window.setTimeout(() => spawnFirework(w * 0.35, h * 0.42, isMobile ? 24 : 44), 900),
      window.setTimeout(() => spawnFirework(w * 0.68, h * 0.4, isMobile ? 24 : 44), 1350)
    );

    if (showBanner) {
      timers.push(
        window.setTimeout(() => {
          spawnFirework(w * 0.5, h * 0.3, isMobile ? 30 : 54);
          spawnShower(isMobile ? 28 : 50);
        }, 2100)
      );
    }

    const drawHeart = (c: CanvasRenderingContext2D, size: number) => {
      c.beginPath();
      c.moveTo(0, size * 0.35);
      c.bezierCurveTo(-size, -size * 0.4, -size * 0.5, -size * 1.1, 0, -size * 0.45);
      c.bezierCurveTo(size * 0.5, -size * 1.1, size, -size * 0.4, 0, size * 0.35);
      c.closePath();
      c.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const next: CanvasParticle[] = [];

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= p.kind === 'spark' ? 0.985 : 0.995;
        p.rotation += p.vr;
        p.alpha -= p.decay;

        if (p.alpha > 0.02 && p.y < window.innerHeight + 60) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.kind === 'spark') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.kind === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.55, p.size, 0.25, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.kind === 'heart') {
            drawHeart(ctx, p.size * 1.25);
          } else {
            ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
          }
          ctx.restore();
          next.push(p);
        }
      }

      particlesRef.current = next;
      if (next.length > 0) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        rafRef.current = null;
      }
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('resize', resize);
    };
  }, [burstKey, showBanner]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[85] h-full w-full"
        aria-hidden="true"
      />

      {showBanner && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Royal Celebration Message"
          className="fixed inset-0 z-[84] flex items-center justify-center p-5 bg-black/50 backdrop-blur-sm"
        >
          <div className="relative max-w-lg w-full rounded-2xl p-8 sm:p-10 text-center royal-card border border-[var(--color-rosegold)]/60">
            <button
              type="button"
              onClick={onDismissBanner}
              aria-label="Close celebration message"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-blush)] text-[var(--color-rose-velvet)]">
              <Sparkles className="w-6 h-6" />
            </div>

            <p className="font-script text-4xl text-[var(--color-accent)]">
              Congratulations
            </p>
            <h3 className="mt-1 font-serif-display text-4xl sm:text-5xl font-semibold text-golden">
              {COUPLE_NAMES}
            </h3>
            <p className="mt-2 text-xs tracking-[0.2em] text-[var(--color-ink-muted)]">
              Wedding Date Fixed &middot; {WEDDING_DATE_DISPLAY}
            </p>
            <div className="hairline-rule my-5" />
            <p className="text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              {bannerMessage ||
                'May your home always bloom like deep red roses and soft cream hydrangeas — filled with serenity, laughter, faith, and endless warmth.'}
            </p>

            <button
              type="button"
              onClick={onDismissBanner}
              className="mt-7 inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-sm font-medium text-white bg-[var(--color-accent)] hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}
    </>
  );
};
