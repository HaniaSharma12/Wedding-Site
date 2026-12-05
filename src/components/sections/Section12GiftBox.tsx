import React, { useState } from 'react';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';
import { SectionHeading } from '../shared/SectionHeading';
import { audioEngine } from '../../utils/audio';

interface Section12GiftBoxProps {
  opened: boolean;
  onSetOpened: (opened: boolean) => void;
}

const GIFT_MESSAGES = [
  {
    script: 'A Gift of Serenity',
    title: 'May Peace Always Dwell Within Your Home',
    body: 'Heartfelt congratulations to Ambreen & Shehzad! May every morning after 17 January 2027 begin with gratitude, gentle laughter, and quiet contentment.',
  },
  {
    script: 'A Gift of Eternal Bloom',
    title: 'Deep Red Roses & Soft Cream Hydrangeas',
    body: 'May your affection remain rich and vibrant as velvet roses, balanced always by the tenderness, patience, and abundance of cream hydrangeas.',
  },
  {
    script: 'A Gift of Bright Horizons',
    title: 'Every Season Stronger Together',
    body: 'Wishing you endless Barakah, shared adventures, warm family gatherings, and a companionship that turns ordinary hours into treasured keepsakes.',
  },
];

export const Section12GiftBox: React.FC<Section12GiftBoxProps> = ({
  opened,
  onSetOpened,
}) => {
  const [messageIdx, setMessageIdx] = useState(0);

  const handleOpen = () => {
    if (!opened) {
      onSetOpened(true);
      audioEngine.playSparkle();
    } else {
      setMessageIdx((i) => (i + 1) % GIFT_MESSAGES.length);
      audioEngine.playChime();
    }
  };

  const handleClose = () => {
    onSetOpened(false);
    audioEngine.playPageTurn();
  };

  const current = GIFT_MESSAGES[messageIdx];

  return (
    <section
      id="gift-box"
      aria-label="Magical Gift Box"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          number="11"
          kicker="Hidden Keepsake"
          scriptPhrase="Untie the Satin Ribbon"
          title="The Magical Gift Box"
          description="Click the pink-and-pearl keepsake box to unfasten its velvet ribbon and unveil a glowing congratulations message for Ambreen & Shehzad."
        />

        <div className="relative mx-auto flex flex-col items-center justify-center pt-10 pb-6">
          {/* Revealed Floating Message Card */}
          <div
            aria-live="polite"
            className={`w-full max-w-md transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              opened
                ? 'opacity-100 -translate-y-4 mb-6 pointer-events-auto max-h-[360px]'
                : 'opacity-0 translate-y-12 mb-0 pointer-events-none max-h-0 overflow-hidden'
            }`}
          >
            <div className="rounded-2xl royal-card border border-[var(--color-rosegold)] p-7 sm:p-8 text-center relative">
              <Sparkles className="w-5 h-5 mx-auto text-[var(--color-rose-velvet)] mb-2" />
              <p className="font-script text-3xl text-[var(--color-accent)] leading-none">
                {current.script}
              </p>
              <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl font-semibold text-golden">
                {current.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                {current.body}
              </p>
              <p className="mt-4 text-[11px] tracking-[0.18em] text-[var(--color-rosegold-strong)]">
                {COUPLE_NAMES} &middot; {WEDDING_DATE_DISPLAY}
              </p>
            </div>
          </div>

          {/* Interactive 3D-Style Keepsake Gift Box */}
          <div className="relative mt-6 flex flex-col items-center">
            {/* Upward Radiant Light Beam when Opened */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 w-64 sm:w-80 h-56 transition-all duration-700 blur-2xl ${
                opened ? 'opacity-85 scale-100' : 'opacity-0 scale-50'
              }`}
              style={{
                background:
                  'radial-gradient(ellipse at bottom, rgba(246,220,232,0.95) 0%, rgba(220,200,240,0.65) 45%, transparent 78%)',
              }}
            />

            {/* Floating Sparkles when Opened */}
            {opened && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 inset-x-0 flex justify-center gap-10"
              >
                {[0, 1, 2, 3, 4].map((s) => (
                  <svg
                    key={s}
                    width={10 + (s % 3) * 4}
                    height={10 + (s % 3) * 4}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-[var(--color-rosegold-strong)] animate-float-slow"
                    style={{ animationDelay: `${s * 0.35}s` }}
                  >
                    <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
                  </svg>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handleOpen}
              aria-label={opened ? 'Show another hidden blessing' : 'Open the magical gift box'}
              aria-expanded={opened}
              className="group relative w-56 sm:w-64 h-48 cursor-pointer focus-visible:rounded-2xl perspective-1200"
            >
              {/* Ribbon Bow on top of lid */}
              <div
                aria-hidden="true"
                className={`absolute left-1/2 top-0 z-30 -translate-x-1/2 transition-all duration-700 ease-out ${
                  opened
                    ? '-translate-y-16 -translate-x-24 -rotate-45 opacity-0 scale-75'
                    : 'translate-y-0 opacity-100 group-hover:scale-105'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <span className="h-9 w-12 -mr-2 rounded-tl-full rounded-tr-full rounded-bl-full border-2 border-[#f6dce8]/70 bg-[#8e1e2e] -rotate-20 shadow-md" />
                  <span className="z-10 h-6 w-6 rounded-full bg-[#b02b3f] border border-[#f6dce8]/80 shadow-sm" />
                  <span className="h-9 w-12 -ml-2 rounded-tl-full rounded-tr-full rounded-br-full border-2 border-[#f6dce8]/70 bg-[#8e1e2e] rotate-20 shadow-md" />
                </div>
              </div>

              {/* Box Lid */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-6 z-20 h-12 rounded-xl border border-[#c99b9b] shadow-lg origin-bottom-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  background:
                    'linear-gradient(135deg, #fff9fc 0%, #eae1f5 55%, #f6dce8 100%)',
                  transform: opened
                    ? 'translate3d(-18px, -22px, 0) rotate(-32deg)'
                    : 'translate3d(0, 0, 0) rotate(0deg)',
                }}
              >
                {/* Vertical satin ribbon across lid */}
                <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-b from-[#a02234] to-[#7d1726]" />
              </div>

              {/* Box Base Body */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 top-16 z-10 rounded-b-xl border border-[#c99b9b]/85 shadow-xl overflow-hidden"
                style={{
                  background:
                    'linear-gradient(180deg, #f3ebf9 0%, #fff9fc 48%, #f6dce8 100%)',
                }}
              >
                {/* Vertical Satin Ribbon */}
                <span
                  className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-[#7d1726] via-[#9f2336] to-[#7d1726] transition-opacity duration-500 ${
                    opened ? 'opacity-75' : 'opacity-100'
                  }`}
                />
                {/* Horizontal Rose-Gold Ribbon */}
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 bg-gradient-to-r from-[#c99b9b]/80 via-[#e6c4c6] to-[#c99b9b]/80" />
                {/* Subtle Monogram Seal */}
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#fff9fc] border border-[#c99b9b] text-xs font-serif-display italic text-[#8e1e2e] shadow-sm">
                  A&amp;S
                </span>
              </div>

              {/* Soft Ground Shadow */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-5 w-48 rounded-full bg-[#251d33]/18 blur-md"
              />
            </button>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleOpen}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                <Gift className="w-4 h-4" />
                <span>{opened ? 'Draw Another Blessing' : 'Open Gift Box'}</span>
              </button>
              {opened && (
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Re-wrap Box</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
