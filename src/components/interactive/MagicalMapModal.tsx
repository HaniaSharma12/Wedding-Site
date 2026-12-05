import React, { useEffect } from 'react';
import { X, Compass, Sparkles } from 'lucide-react';
import { KINGDOM_SECTIONS } from '../../config/sections';

interface MagicalMapModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const MagicalMapModal: React.FC<MagicalMapModalProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const landmarks = KINGDOM_SECTIONS.filter(
    (s) => s.mapX !== undefined && s.mapY !== undefined && s.landmark
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Fairytale Kingdom Map"
      className="fixed inset-0 z-[92] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl royal-card p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="font-script text-3xl text-[var(--color-rosegold-strong)] leading-none">
              Cartography of Joy
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-golden mt-1">
              The Fairytale Kingdom Map
            </h2>
            <p className="text-sm text-[var(--color-ink-muted)] mt-1">
              Select any landmark to travel straight to that chapter of the celebration.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close kingdom map"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-surface)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Fantasy Map Canvas */}
        <div
          className="relative w-full aspect-[16/10] min-h-[300px] rounded-xl overflow-hidden border border-[var(--color-rosegold)]/50"
          style={{
            background:
              'radial-gradient(circle at 22% 24%, var(--color-sky) 0%, var(--color-surface) 42%, var(--color-lilac) 78%, var(--color-blush) 100%)',
          }}
        >
          {/* Decorative SVG parchment contour & winding golden path */}
          <svg
            viewBox="0 0 1000 625"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full pointer-events-none"
            aria-hidden="true"
          >
            {/* Soft kingdom hill contours */}
            <path
              d="M0 490 Q240 420 480 480 T1000 440 L1000 625 L0 625 Z"
              fill="var(--color-lavender)"
              fillOpacity="0.32"
            />
            <ellipse
              cx="810"
              cy="315"
              rx="145"
              ry="78"
              fill="var(--color-sky)"
              fillOpacity="0.65"
              stroke="var(--color-accent-soft)"
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
            {/* Winding dotted royal pathway connecting landmarks */}
            <path
              d="M160 150 C220 220 260 220 310 212 C380 200 410 138 460 138 C530 138 550 225 600 225 C670 225 700 162 740 162 C780 162 850 250 820 300 C780 365 730 355 680 362 C610 375 585 425 540 425 C485 425 460 350 420 350 C360 350 310 375 250 375 C190 375 220 490 340 512 C480 540 640 505 760 488"
              fill="none"
              stroke="var(--color-rosegold-strong)"
              strokeWidth="3"
              strokeDasharray="8 9"
              strokeLinecap="round"
              opacity="0.72"
            />
            {/* Inner ornamental frame */}
            <rect
              x="18"
              y="18"
              width="964"
              height="589"
              rx="10"
              fill="none"
              stroke="var(--color-rosegold)"
              strokeWidth="1.5"
              strokeOpacity="0.55"
            />
          </svg>

          {/* Compass Rose */}
          <div
            aria-hidden="true"
            className="hidden sm:flex absolute bottom-5 left-6 items-center gap-2 text-xs text-[var(--color-ink-muted)] pointer-events-none"
          >
            <Compass className="w-5 h-5 text-[var(--color-rosegold-strong)]" />
            <span className="font-serif-display italic text-sm">
              Kingdom of Ambreen &amp; Shehzad
            </span>
          </div>

          {/* Clickable Landmark Pins */}
          {landmarks.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                onClose();
                onNavigate(sec.id);
              }}
              style={{ left: `${sec.mapX}%`, top: `${sec.mapY}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus-visible:z-20 hover:z-20"
            >
              <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[var(--color-surface-elevated)] border-2 border-[var(--color-rose-velvet)] text-[10px] sm:text-xs font-semibold tabular-nums text-[var(--color-ink)] shadow-md transition-transform duration-200 group-hover:scale-115 group-hover:bg-[var(--color-rose-velvet)] group-hover:text-white">
                {sec.number}
              </span>
              <span className="mt-1 px-2 py-0.5 rounded bg-[var(--color-surface-elevated)]/92 border border-[var(--color-border)] text-[10px] sm:text-[11px] font-medium text-[var(--color-ink)] whitespace-nowrap shadow-xs">
                {sec.landmark}
              </span>
            </button>
          ))}
        </div>

        {/* Full mobile-friendly quick jump grid */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {landmarks.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                onClose();
                onNavigate(sec.id);
              }}
              className="flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-surface)] text-left text-xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[var(--color-rosegold-strong)] shrink-0" />
              <span className="truncate font-medium text-[var(--color-ink)]">
                {sec.number}. {sec.landmark}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
