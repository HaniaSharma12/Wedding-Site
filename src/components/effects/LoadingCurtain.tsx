import React, { useEffect, useState } from 'react';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';

interface LoadingCurtainProps {
  visible: boolean;
  onComplete: () => void;
}

export const LoadingCurtain: React.FC<LoadingCurtainProps> = ({ visible, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setProgress(0);
    setFading(false);

    const start = performance.now();
    const duration = 1250;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setFading(true);
        window.setTimeout(onComplete, 480);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Opening the fairytale kingdom"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 35%, var(--color-lavender) 0%, var(--color-blush) 42%, var(--color-bg) 100%)',
      }}
    >
      {/* Subtle twinkling star field */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[
          { left: '14%', top: '20%', delay: '0s', size: 10 },
          { left: '82%', top: '18%', delay: '0.5s', size: 12 },
          { left: '24%', top: '72%', delay: '1.1s', size: 8 },
          { left: '74%', top: '68%', delay: '0.3s', size: 10 },
          { left: '50%', top: '12%', delay: '0.8s', size: 14 },
          { left: '36%', top: '28%', delay: '1.4s', size: 7 },
          { left: '66%', top: '30%', delay: '0.2s', size: 9 },
        ].map((star, idx) => (
          <svg
            key={idx}
            width={star.size}
            height={star.size}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="absolute text-[var(--color-accent)] animate-twinkle"
            style={{ left: star.left, top: star.top, animationDelay: star.delay }}
          >
            <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
          </svg>
        ))}
      </div>

      {/* Delicate architectural castle silhouette */}
      <div className="relative mb-7 flex flex-col items-center">
        <svg
          width="118"
          height="108"
          viewBox="0 0 120 110"
          fill="none"
          aria-hidden="true"
          className="text-[var(--color-accent)] drop-shadow-sm"
        >
          {/* Central Spire */}
          <path d="M60 6L67 28H53L60 6Z" fill="currentColor" fillOpacity="0.88" />
          <rect x="53" y="28" width="14" height="32" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="60" cy="40" r="2.2" fill="var(--color-rose-velvet)" />
          {/* Left Spire */}
          <path d="M34 26L40 44H28L34 26Z" fill="currentColor" fillOpacity="0.78" />
          <rect x="28" y="44" width="12" height="44" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.2" />
          {/* Right Spire */}
          <path d="M86 26L92 44H80L86 26Z" fill="currentColor" fillOpacity="0.78" />
          <rect x="80" y="44" width="12" height="44" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.2" />
          {/* Far Left & Right Turrets */}
          <path d="M16 46L21 58H11L16 46Z" fill="currentColor" fillOpacity="0.65" />
          <rect x="11" y="58" width="10" height="30" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.1" />
          <path d="M104 46L109 58H99L104 46Z" fill="currentColor" fillOpacity="0.65" />
          <rect x="99" y="58" width="10" height="30" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.1" />
          {/* Main Keep */}
          <rect x="40" y="54" width="40" height="34" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.2" />
          {/* Arched Gate */}
          <path d="M53 88V72C53 68.1 56.1 65 60 65C63.9 65 67 68.1 67 72V88" fill="var(--color-rosegold)" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.2" />
          {/* Cloud Base */}
          <path
            d="M8 92C14 86 24 86 30 90C36 83 49 83 56 89C64 83 78 83 86 89C93 85 105 86 112 92"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Floating crown star */}
          <path d="M60 0L61.2 3.2L64.4 4.4L61.2 5.6L60 8.8L58.8 5.6L55.6 4.4L58.8 3.2L60 0Z" fill="var(--color-rose-velvet)" />
        </svg>
      </div>

      <p className="font-script text-3xl sm:text-4xl text-[var(--color-accent)] mb-1">
        A Beautiful Beginning
      </p>
      <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold tracking-tight text-golden">
        {COUPLE_NAMES}
      </h1>
      <p className="mt-2 text-xs tracking-[0.2em] text-[var(--color-ink-muted)]">
        Wedding Date Fixed &middot; {WEDDING_DATE_DISPLAY}
      </p>

      {/* Progress Bar */}
      <div className="mt-8 w-56 sm:w-64">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-border)]">
          <div
            className="h-full transition-transform duration-150 ease-out origin-left"
            style={{
              transform: `scaleX(${progress / 100})`,
              background:
                'linear-gradient(90deg, var(--color-rosegold), var(--color-rose-velvet), var(--color-accent))',
            }}
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--color-ink-muted)]">
          <span>Opening the kingdom</span>
          <span className="tabular-nums">{progress}%</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setFading(true);
          window.setTimeout(onComplete, 200);
        }}
        className="mt-7 text-xs tracking-wide text-[var(--color-accent)] underline underline-offset-4 hover:opacity-75 transition-opacity whitespace-nowrap"
      >
        Skip animation
      </button>
    </div>
  );
};
