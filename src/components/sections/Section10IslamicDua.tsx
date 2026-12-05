import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { SectionHeading } from '../shared/SectionHeading';
import { HiddenRelicSpot } from '../shared/HiddenRelicSpot';
import { audioEngine } from '../../utils/audio';

interface Section10IslamicDuaProps {
  relicFound: boolean;
  onDiscoverRelic: (id: string) => void;
}

const ARABIC_DUA = 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ';
const TRANSLITERATION =
  'Bārakallāhu lakumā wa bāraka ʿalaykumā wa jamaʿa baynakumā fī khayr.';
const TRANSLATION =
  'May Allah bless you both, shower His blessings upon you, and bring you together in goodness.';

export const Section10IslamicDua: React.FC<Section10IslamicDuaProps> = ({
  relicFound,
  onDiscoverRelic,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${ARABIC_DUA}\n\n"${TRANSLATION}"\n— Wedding Date Blessing for Ambreen & Shehzad (17 January 2027)`
      );
      setCopied(true);
      audioEngine.playChime();
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="dua"
      aria-label="Blessings and Islamic Dua"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* Hidden Relic #4 */}
      <div className="absolute right-6 bottom-12 sm:right-14 sm:bottom-20 z-20">
        <HiddenRelicSpot
          relicId="relic-dua-star"
          found={relicFound}
          onDiscover={onDiscoverRelic}
        />
      </div>

      <div className="mx-auto max-w-4xl">
        <SectionHeading
          number="10"
          kicker="Sacred Prayers"
          scriptPhrase="Barakah & Mercy"
          title="Blessings and Islamic Dua"
          description="A timeless prayer of blessing recited as family and friends celebrate the fixing of Ambreen & Shehzad’s wedding date."
        />

        {/* Serene Pearl & Lavender Geometric Sanctuary Card */}
        <div
          className="relative rounded-3xl p-4 sm:p-6 border border-[var(--color-rosegold)]/55 shadow-lg overflow-hidden"
          style={{
            background:
              'linear-gradient(160deg, var(--color-surface-elevated) 0%, var(--color-lilac) 52%, var(--color-surface-elevated) 100%)',
          }}
        >
          {/* Subtle Islamic Geometric 8-Point Star Background Filigree */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] text-[var(--color-accent)]"
          >
            <defs>
              <pattern
                id="islamic-star-lattice"
                width="72"
                height="72"
                patternUnits="userSpaceOnUse"
              >
                <g fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="20" y="20" width="32" height="32" />
                  <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
                  <circle cx="36" cy="36" r="6" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#islamic-star-lattice)" />
          </svg>

          {/* Inner Ornamental Arch Frame */}
          <div className="relative rounded-2xl border border-[var(--color-rosegold)]/60 bg-[var(--color-surface-elevated)]/92 px-6 py-12 sm:px-14 sm:py-16 text-center backdrop-blur-xs">
            {/* Top 8-Point Geometric Rub el Hizb Emblem */}
            <div className="mx-auto mb-8 flex items-center justify-center" aria-hidden="true">
              <svg
                width="44"
                height="44"
                viewBox="0 0 48 48"
                fill="none"
                className="text-[var(--color-rosegold-strong)]"
              >
                <rect
                  x="11"
                  y="11"
                  width="26"
                  height="26"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <rect
                  x="11"
                  y="11"
                  width="26"
                  height="26"
                  transform="rotate(45 24 24)"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="24" cy="24" r="4" fill="currentColor" fillOpacity="0.45" />
              </svg>
            </div>

            {/* Accurate Right-to-Left Arabic Calligraphy */}
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-3xl sm:text-4xl md:text-5xl leading-[2] sm:leading-[1.95] text-[var(--color-ink)] font-normal tracking-normal"
            >
              {ARABIC_DUA}
            </p>

            <div className="hairline-rule my-8 mx-auto max-w-sm" />

            {/* English Translation */}
            <blockquote className="mx-auto max-w-2xl font-serif-display text-xl sm:text-2xl md:text-[26px] italic leading-relaxed text-[var(--color-ink)]">
              &ldquo;{TRANSLATION}&rdquo;
            </blockquote>

            {/* Transliteration */}
            <p className="mt-4 text-xs sm:text-sm text-[var(--color-ink-muted)] tracking-wide">
              {TRANSLITERATION}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <span className="text-xs text-[var(--color-ink-muted)]">
                Ameen &middot; For Ambreen &amp; Shehzad
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Dua copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Dua</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
