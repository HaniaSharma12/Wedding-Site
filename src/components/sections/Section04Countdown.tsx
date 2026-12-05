import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import {
  COUPLE_NAMES,
  TARGET_WEDDING_TIMESTAMP,
  WEDDING_DATE_DISPLAY,
} from '../../config/themes';
import { SectionHeading } from '../shared/SectionHeading';

interface Section04CountdownProps {
  onZeroReached: () => void;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeRemaining(targetMs: number): TimeParts {
  const diff = Math.max(0, targetMs - Date.now());
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isComplete: false };
}

export const Section04Countdown: React.FC<Section04CountdownProps> = ({
  onZeroReached,
}) => {
  const [time, setTime] = useState<TimeParts>(() =>
    computeRemaining(TARGET_WEDDING_TIMESTAMP)
  );
  const [previewZero, setPreviewZero] = useState(false);
  const celebratedRef = useRef(false);

  useEffect(() => {
    const update = () => {
      const next = computeRemaining(TARGET_WEDDING_TIMESTAMP);
      setTime(next);
      if (next.isComplete && !celebratedRef.current) {
        celebratedRef.current = true;
        onZeroReached();
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [onZeroReached]);

  const activeComplete = previewZero || time.isComplete;

  const units = [
    { label: 'Days', value: activeComplete ? 0 : time.days, accent: 'var(--color-lavender)' },
    { label: 'Hours', value: activeComplete ? 0 : time.hours, accent: 'var(--color-blush)' },
    { label: 'Minutes', value: activeComplete ? 0 : time.minutes, accent: 'var(--color-sky)' },
    { label: 'Seconds', value: activeComplete ? 0 : time.seconds, accent: 'var(--color-lilac)' },
  ];

  const handleTogglePreview = () => {
    if (!previewZero) {
      setPreviewZero(true);
      onZeroReached();
    } else {
      setPreviewZero(false);
    }
  };

  return (
    <section
      id="countdown"
      aria-label="Live Wedding Countdown"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          number="04"
          kicker="Asia / Karachi Time (PKT · UTC+5)"
          scriptPhrase="Counting Every Cherished Moment"
          title={`Until ${WEDDING_DATE_DISPLAY}`}
          description="Every tick brings the fairytale closer to dawn — live to the second for the wedding day of Ambreen and Shehzad."
        />

        {/* Pearl & Flower Inspired Countdown Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {units.map((u, idx) => (
            <div
              key={u.label}
              className="group relative flex flex-col items-center justify-center rounded-2xl royal-card px-4 py-8 sm:py-11 text-center overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Soft Pearl & Petal Radial Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-24 w-32 rounded-full blur-2xl opacity-75"
                style={{ backgroundColor: u.accent }}
              />

              {/* Delicate Top Pearl Ornament */}
              <div
                aria-hidden="true"
                className="relative mb-4 flex items-center justify-center gap-1.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-rosegold)]/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-hydrangea)] border border-[var(--color-rosegold)] shadow-xs" />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-rosegold)]/60" />
              </div>

              <span
                key={`${u.label}-${u.value}`}
                className="relative font-serif-display text-5xl sm:text-6xl md:text-7xl font-semibold tabular-nums tracking-tight text-golden leading-none"
              >
                {idx === 0 ? String(u.value) : String(u.value).padStart(2, '0')}
              </span>

              <span className="relative mt-3 text-xs sm:text-sm tracking-[0.18em] text-[var(--color-ink-muted)]">
                {u.label}
              </span>

              {/* Bottom Fine Botanical Arc */}
              <svg
                aria-hidden="true"
                width="64"
                height="12"
                viewBox="0 0 64 12"
                fill="none"
                className="mt-4 text-[var(--gold-solid)] opacity-70"
              >
                <path
                  d="M2 6C14 11 26 1 32 6C38 1 50 11 62 6"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ))}
        </div>

        {/* Zero-State Special Celebration Message */}
        {activeComplete && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 rounded-2xl p-8 text-center border border-[var(--color-rosegold)] bg-gradient-to-br from-[var(--color-lavender)]/45 via-[var(--color-blush)]/45 to-[var(--color-sky)]/45"
          >
            <Sparkles className="w-7 h-7 mx-auto text-[var(--color-rose-velvet)] mb-2" />
            <p className="font-script text-4xl text-[var(--color-accent)]">
              The Fairytale Day Has Arrived
            </p>
            <h3 className="font-serif-display text-3xl sm:text-4xl font-semibold text-golden mt-1">
              Happy Wedding Day, {COUPLE_NAMES}!
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[var(--color-ink-muted)]">
              May this cherished 17 January 2027 shine brighter than every star in the sky,
              surrounded by love, prayers, and deep joy.
            </p>
          </div>
        )}

        {/* Metadata & Optional Zero-State Preview Control */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-[var(--color-ink-muted)]">
          <span>Target: 17 January 2027 &middot; 12:00 AM PKT</span>
          {!time.isComplete && (
            <>
              <span className="hidden sm:inline" aria-hidden="true">
                &middot;
              </span>
              <button
                type="button"
                onClick={handleTogglePreview}
                className="inline-flex items-center gap-1.5 text-[var(--color-accent)] font-medium hover:underline underline-offset-4 cursor-pointer min-h-[36px] px-2"
              >
                {previewZero ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Return to live countdown</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Preview wedding day celebration</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
