import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { audioEngine } from '../../utils/audio';

interface Section17CelebrationProps {
  onLaunchGrandCelebration: () => void;
}

export const Section17Celebration: React.FC<Section17CelebrationProps> = ({
  onLaunchGrandCelebration,
}) => {
  const [triggerCount, setTriggerCount] = useState(0);

  const handleCelebrate = () => {
    setTriggerCount((c) => c + 1);
    audioEngine.playCelebration();
    onLaunchGrandCelebration();
  };

  return (
    <section
      id="celebration"
      aria-label="Royal Celebration"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          number="15"
          kicker="The Grand Finale"
          scriptPhrase="Raise a Shower of Petals"
          title="Royal Celebration"
          description="Celebrate Ambreen & Shehzad’s fixed wedding date — ignite golden fireworks, floating deep red rose petals, cream hydrangea florets, glowing hearts, and confetti across your screen."
        />

        <div className="relative rounded-3xl overflow-hidden border border-[var(--color-rosegold)]/60 shadow-2xl min-h-[400px] sm:min-h-[450px] flex items-center justify-center text-center px-6 py-16">
          {/* Backdrop */}
          <ResilientImage
            src={ASSETS.heroCastle}
            alt="Fairytale castle framed by real deep red roses and soft cream hydrangeas"
            className="absolute inset-0 h-full w-full object-cover"
            fallbackTitle="Royal Celebration Pavilion"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(48,14,32,0.58) 0%, rgba(34,10,24,0.86) 100%)',
            }}
          />

          {/* Subtle ambient stars */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {[
              [14, 22], [26, 74], [82, 20], [88, 66], [48, 14], [64, 78],
            ].map(([x, y], i) => (
              <svg
                key={i}
                width={10 + (i % 3) * 3}
                height={10 + (i % 3) * 3}
                viewBox="0 0 24 24"
                fill="#f6dce8"
                className="absolute animate-twinkle"
                style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.5}s` }}
              >
                <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
              </svg>
            ))}
          </div>

          <div className="relative z-10 max-w-2xl text-white">
            <p className="font-script text-4xl sm:text-5xl text-[#f6dce8] leading-none">
              Wedding Date Fixed
            </p>
            <h3 className="mt-2 font-serif-display text-4xl sm:text-6xl font-semibold tracking-tight text-golden-light">
              {COUPLE_NAMES}
            </h3>
            <p className="mt-2 text-xs sm:text-sm tracking-[0.22em] text-white/90">
              {WEDDING_DATE_DISPLAY}
            </p>

            <div className="mt-9 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={handleCelebrate}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[54px] px-8 sm:px-10 py-3.5 rounded-xl bg-[#fff4f9] text-[#341524] text-sm sm:text-base font-semibold shadow-[0_18px_42px_-12px_rgba(0,0,0,0.65)] hover:bg-[#f6dce8] transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-5 h-5 text-[#8e1e2e] transition-transform group-hover:rotate-12" />
                <span>Celebrate Ambreen &amp; Shehzad</span>
                <Heart className="w-4 h-4 text-[#8e1e2e] fill-[#8e1e2e]" />
              </button>

              {triggerCount > 0 && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-xs text-[#f6dce8] tabular-nums"
                >
                  Celebration launched {triggerCount} {triggerCount === 1 ? 'time' : 'times'} this
                  visit
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
