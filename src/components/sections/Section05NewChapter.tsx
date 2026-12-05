import React from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { audioEngine } from '../../utils/audio';

interface Section05NewChapterProps {
  bookOpen: boolean;
  onToggleBook: (open: boolean) => void;
}

export const Section05NewChapter: React.FC<Section05NewChapterProps> = ({
  bookOpen,
  onToggleBook,
}) => {
  const handleToggle = () => {
    onToggleBook(!bookOpen);
    audioEngine.playPageTurn();
  };

  return (
    <section
      id="new-chapter"
      aria-label="A New Chapter Begins"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[var(--color-surface)]/65 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          number="05"
          kicker="The Royal Announcement"
          scriptPhrase="Written in the Stars"
          title="A New Chapter Begins"
          description="Open the keepsake volume below to read the official wedding date announcement for Ambreen and Shehzad."
        />

        {/* Animated Storybook Opening Effect */}
        <div className="mx-auto max-w-3xl perspective-1200">
          <div className="relative rounded-2xl royal-card overflow-hidden min-h-[420px] sm:min-h-[460px] grid grid-cols-1 md:grid-cols-12">
            {/* Left Illustrated Spine / Cover Flap */}
            <div
              className={`relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                bookOpen ? 'md:col-span-5' : 'md:col-span-12'
              }`}
              style={{
                background:
                  'linear-gradient(155deg, var(--color-lavender) 0%, var(--color-blush) 55%, var(--color-sky) 100%)',
              }}
            >
              <ResilientImage
                src={ASSETS.floralBouquet}
                alt="Fresh deep red velvet roses and cream hydrangeas"
                className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-multiply dark:mix-blend-soft-light"
                fallbackTitle="Keepsake Cover"
              />
              <div className="relative z-10 flex h-full min-h-[320px] flex-col items-center justify-center p-8 sm:p-10 text-center border-r border-[var(--color-rosegold)]/35">
                <div className="w-full max-w-sm rounded-xl border border-[var(--color-rosegold-strong)]/60 p-6 sm:p-8 bg-[var(--color-bg)]/82 backdrop-blur-xs">
                  <p className="text-[11px] tracking-[0.22em] text-[var(--color-ink-muted)]">
                    Volume I &middot; 2027
                  </p>
                  <p className="mt-3 font-script text-3xl sm:text-4xl text-[var(--color-accent)]">
                    A Beautiful Beginning
                  </p>
                  <h3 className="mt-1 font-serif-display text-3xl sm:text-4xl font-semibold text-golden">
                    {COUPLE_NAMES}
                  </h3>
                  <div className="hairline-rule my-4" />
                  <p className="text-xs tracking-[0.18em] text-[var(--color-ink-muted)]">
                    Wedding Date Fixed &middot; {WEDDING_DATE_DISPLAY}
                  </p>

                  {!bookOpen && (
                    <button
                      type="button"
                      onClick={handleToggle}
                      className="mt-7 inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Open the Keepsake</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Parchment Announcement Page (Revealed on Open) */}
            {bookOpen && (
              <div className="md:col-span-7 flex flex-col justify-center p-8 sm:p-12 bg-[var(--color-surface-elevated)] animate-[fadeIn_0.5s_ease-out]">
                <p className="text-xs tracking-[0.2em] text-[var(--color-accent)]">
                  Wedding Date Fix Congratulations
                </p>
                <h3 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold leading-tight text-golden">
                  The Wedding Date Has Been Joyfully Fixed
                </h3>

                <div className="hairline-rule my-5" />

                <div className="space-y-4 text-[15px] leading-[1.75] text-[var(--color-ink-muted)]">
                  <p>
                    Warmest congratulations to{' '}
                    <strong className="font-semibold text-[var(--color-ink)]">
                      Ambreen &amp; Shehzad
                    </strong>{' '}
                    and their families as their wedding date is officially fixed for{' '}
                    <strong className="font-semibold text-[var(--color-ink)]">
                      {WEDDING_DATE_DISPLAY}
                    </strong>
                    .
                  </p>
                  <p>
                    May this new chapter carry the tenderness of spring mornings, the warmth of
                    cherished family gatherings, the serenity of heartfelt prayers, and the quiet
                    magic of two lives walking hand in hand.
                  </p>
                  <p className="font-serif-display italic text-lg text-[var(--color-ink)]">
                    Here is to a lifetime draped in compassion, joy, and fresh blossoms.
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
                  <span className="font-script text-2xl text-[var(--color-rose-velvet)]">
                    With heartfelt love
                  </span>
                  <button
                    type="button"
                    onClick={handleToggle}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Close cover</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
