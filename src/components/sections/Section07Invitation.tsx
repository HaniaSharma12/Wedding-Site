import React, { useState } from 'react';
import { RefreshCw, Calendar, Sparkles } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { audioEngine } from '../../utils/audio';

interface Section07InvitationProps {
  onNavigate: (sectionId: string) => void;
}

export const Section07Invitation: React.FC<Section07InvitationProps> = ({ onNavigate }) => {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => {
    setFlipped((f) => !f);
    audioEngine.playPageTurn();
  };

  return (
    <section
      id="invitation"
      aria-label="Royal Wedding Invitation"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[var(--color-surface)]/65 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          number="07"
          kicker="Wedding Date Fixed"
          scriptPhrase="With Grace & Joy"
          title="Royal Congratulations Keepsake"
          description="Turn the pearl-pink and rose-gold botanical card to read the keepsake blessing celebrating Ambreen & Shehzad's fixed wedding date."
        />

        <div className="mx-auto max-w-lg perspective-1200">
          <div
            onClick={toggleFlip}
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={
              flipped
                ? 'Showing back of royal invitation card. Activate to flip to front.'
                : 'Showing front of royal invitation card. Activate to flip to back.'
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip();
              }
            }}
            className="relative w-full min-h-[560px] sm:min-h-[600px] cursor-pointer preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* FRONT FACE — Pearl White, Lavender Floral Border & Rose Gold Details */}
            <div
              className="backface-hidden absolute inset-0 rounded-2xl p-4 sm:p-5 shadow-xl border border-[#c99b9b]/70"
              style={{
                background:
                  'linear-gradient(155deg, #fff9fc 0%, #f4ecfa 48%, #fbf0f5 100%)',
              }}
            >
              {/* Pink & Gold Ornamental Double Frame */}
              <div className="relative flex h-full w-full flex-col justify-between rounded-xl border-2 border-[#f4cfe1] p-2.5">
                <div className="relative flex h-full w-full flex-col items-center justify-between rounded-lg border border-[#c88d76]/80 px-6 py-7 sm:px-9 sm:py-9 text-center text-[#341524] bg-[#fff5fa]/94">
                  {/* Top Real Botanical Vignette */}
                  <div className="w-full">
                    <div className="mx-auto mb-4 h-24 w-44 overflow-hidden rounded-full border border-[#c88d76]/60 shadow-xs">
                      <ResilientImage
                        src={ASSETS.floralBouquet}
                        alt="Deep red roses and soft cream hydrangeas"
                        className="h-full w-full object-cover"
                        fallbackTitle="Botanical Crest"
                      />
                    </div>
                    <p className="text-[11px] tracking-[0.26em] text-[#7a455e]">
                      Wedding Date Fix Congratulations
                    </p>
                  </div>

                  {/* Center Names */}
                  <div className="my-4">
                    <p className="font-script text-3xl sm:text-4xl text-[#8e244d] mb-2">
                      A Beautiful Beginning
                    </p>
                    <h3 className="font-serif-display text-4xl sm:text-5xl font-semibold tracking-tight text-golden-dark leading-[1.08]">
                      Ambreen
                      <span className="block font-script text-4xl sm:text-5xl font-normal text-[#8e1e2e] my-0.5">
                        &amp;
                      </span>
                      Shehzad
                    </h3>
                  </div>

                  {/* Date & Footer */}
                  <div className="w-full">
                    <div className="my-4 flex items-center justify-center gap-3" aria-hidden="true">
                      <span className="h-px w-12 bg-[#c99b9b]/70" />
                      <Sparkles className="w-3.5 h-3.5 text-[#8e1e2e]" />
                      <span className="h-px w-12 bg-[#c99b9b]/70" />
                    </div>
                    <p className="font-serif-display text-2xl sm:text-3xl font-medium tracking-[0.08em] text-[#251d33]">
                      {WEDDING_DATE_DISPLAY}
                    </p>
                    <p className="mt-1.5 text-xs text-[#65577c]">
                      Sunday &middot; Wedding Date Fixed &middot; PKT
                    </p>
                    <p className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6c5a91]">
                      <RefreshCw className="w-3 h-3" />
                      <span>Tap card to turn over</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* BACK FACE — Lavender Silk Keepsake Reverse */}
            <div
              className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl p-4 sm:p-5 shadow-xl border border-[#c99b9b]/70"
              style={{
                background:
                  'linear-gradient(155deg, #eae1f5 0%, #fff9fc 50%, #dcebfa 100%)',
              }}
            >
              <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[#c99b9b]/80 px-7 py-9 sm:px-10 sm:py-11 text-center text-[#251d33] bg-[#fff9fc]/88">
                <div>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c99b9b] bg-[#f6dce8]/55">
                    <span className="font-serif-display text-xl italic text-[#8e1e2e]">
                      A&amp;S
                    </span>
                  </div>
                  <p className="mt-4 text-[11px] tracking-[0.24em] text-[#7a455e]">
                    Date Fixed Celebration
                  </p>
                  <h3 className="mt-2 font-serif-display text-3xl font-semibold text-golden-dark">
                    Together in Prayer &amp; Joy
                  </h3>
                </div>

                <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#5c2e44]">
                  <p>
                    This digital keepsake celebrates the joyous news that{' '}
                    <strong className="font-semibold text-[#341524]">{COUPLE_NAMES}</strong>&apos;s
                    wedding date is fixed for 17 January 2027.
                  </p>
                  <p>
                    Explore the Enchanted Garden, release a glowing lantern across the starry
                    night sky, or download a personalized congratulations card to share with loved
                    ones.
                  </p>
                </div>

                <div className="pt-5 border-t border-[#c99b9b]/45 space-y-3">
                  <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#341524]">
                    <Calendar className="w-3.5 h-3.5 text-[#8e1e2e]" />
                    <span>{WEDDING_DATE_DISPLAY} &middot; Asia/Karachi</span>
                  </div>
                  <div
                    className="flex flex-wrap items-center justify-center gap-2 pt-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate('lanterns')}
                      className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#8e244d] text-white text-xs font-medium hover:opacity-90 cursor-pointer whitespace-nowrap"
                    >
                      Release a Lantern
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('greeting-card')}
                      className="min-h-[38px] px-4 py-1.5 rounded-lg border border-[#c88d76] text-[#341524] text-xs font-medium hover:bg-[#f7c9dd]/60 cursor-pointer whitespace-nowrap"
                    >
                      Download Card
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={toggleFlip}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{flipped ? 'Show Front of Invitation' : 'Flip Invitation Card'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
