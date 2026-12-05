import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { WEDDING_DATE_DISPLAY } from '../../config/themes';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { HiddenRelicSpot } from '../shared/HiddenRelicSpot';
import { audioEngine } from '../../utils/audio';

interface Section03CoupleProps {
  relicFound: boolean;
  onDiscoverRelic: (id: string) => void;
}

export const Section03Couple: React.FC<Section03CoupleProps> = ({
  relicFound,
  onDiscoverRelic,
}) => {
  const [revealKey, setRevealKey] = useState(0);

  const replayNames = () => {
    setRevealKey((k) => k + 1);
    audioEngine.playSparkle();
  };

  const renderAnimatedName = (name: string, baseDelay: number) => (
    <span className="inline-flex flex-wrap justify-center" aria-label={name}>
      {name.split('').map((char, idx) => (
        <motion.span
          key={`${revealKey}-${idx}`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.55,
            delay: baseDelay + idx * 0.055,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {char}
        </motion.span>
      ))}
    </span>
  );

  return (
    <section
      id="couple"
      aria-label="Royal Couple Introduction"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-[var(--color-surface)]/65"
    >
      {/* Hidden Relic #1 */}
      <div className="absolute right-6 top-10 sm:right-14 sm:top-16 z-20">
        <HiddenRelicSpot
          relicId="relic-couple-star"
          found={relicFound}
          onDiscover={onDiscoverRelic}
        />
      </div>

      {/* Subtle floating heart accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '10%', top: '26%', delay: '0s', size: 16 },
          { left: '88%', top: '60%', delay: '1.6s', size: 14 },
          { left: '16%', top: '76%', delay: '2.4s', size: 12 },
          { left: '80%', top: '28%', delay: '0.9s', size: 18 },
        ].map((h, i) => (
          <Heart
            key={i}
            className="absolute text-[var(--color-rosegold)]/40 animate-float-slow"
            style={{
              left: h.left,
              top: h.top,
              width: h.size,
              height: h.size,
              animationDelay: h.delay,
            }}
            fill="currentColor"
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          number="03"
          kicker="The Honored Union"
          scriptPhrase="Two Hearts, One Promise"
          title="Introducing the Royal Couple"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Typographic Monogram & Animated Names */}
          <div className="lg:col-span-7 flex flex-col justify-center rounded-2xl royal-card p-8 sm:p-12 text-center relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-80 rounded-full blur-3xl opacity-55"
              style={{
                background:
                  'radial-gradient(circle, var(--color-blush) 0%, var(--color-lavender) 60%, transparent 100%)',
              }}
            />

            {/* Delicate Monogram Crest */}
            <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--gold-solid)]/60 bg-[var(--color-bg)]">
              <span className="font-serif-display text-2xl italic font-semibold text-golden">
                A &amp; S
              </span>
            </div>

            <div className="relative space-y-2">
              <h3 className="font-serif-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-golden">
                {renderAnimatedName('Ambreen', 0.05)}
              </h3>

              <p className="font-script text-4xl sm:text-5xl text-[var(--color-accent)] leading-none py-1">
                &amp;
              </p>

              <h3 className="font-serif-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-golden">
                {renderAnimatedName('Shehzad', 0.35)}
              </h3>
            </div>

            <div className="hairline-rule my-7" />

            <p className="mx-auto max-w-lg text-[15px] sm:text-base leading-relaxed text-[var(--color-ink-muted)]">
              Congratulations to Ambreen &amp; Shehzad on the joyous fixing of their wedding date!
              Like deep red velvet roses resting beside luminous soft cream hydrangeas, may their
              lives intertwine in beauty, kindness, grace, and enduring peace.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs tracking-[0.14em] text-[var(--color-ink-muted)]">
              <span>Wedding Date Fixed</span>
              <span aria-hidden="true">&middot;</span>
              <span className="font-semibold text-[var(--color-ink)]">{WEDDING_DATE_DISPLAY}</span>
              <span aria-hidden="true">&middot;</span>
              <button
                type="button"
                onClick={replayNames}
                className="text-[var(--color-accent)] underline underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                Replay reveal
              </button>
            </div>
          </div>

          {/* Right Botanical Real-Flower Still Life (No Couple Photographs) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[320px] lg:h-full overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-md">
              <ResilientImage
                src={ASSETS.floralBouquet}
                alt="Freshly picked hand-tied bouquet of real deep red velvet roses and soft cream hydrangeas resting on pale silk"
                className="h-full w-full object-cover"
                fallbackTitle="Deep Red Roses & Cream Hydrangeas"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1f162b]/80 via-[#1f162b]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="font-script text-2xl text-[#f6dce8] leading-tight">
                  Floral Emblem
                </p>
                <p className="text-xs sm:text-sm text-white/90 mt-1">
                  Deep red velvet roses for devotion &middot; Soft cream hydrangeas for grace
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
