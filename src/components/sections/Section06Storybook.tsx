import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { HiddenRelicSpot } from '../shared/HiddenRelicSpot';
import { audioEngine } from '../../utils/audio';

interface Section06StorybookProps {
  relicFound: boolean;
  onDiscoverRelic: (id: string) => void;
}

interface Chapter {
  roman: string;
  title: string;
  script: string;
  image: string;
  imageAlt: string;
  body: string;
  closingVerse: string;
}

const CHAPTERS: Chapter[] = [
  {
    roman: 'Chapter I',
    title: 'A Beautiful Beginning',
    script: 'Once upon a sunlit dawn',
    image: ASSETS.heroCastle,
    imageAlt: 'Fairytale castle above pastel lavender clouds framed by deep red roses and cream hydrangeas',
    body: 'Every remarkable tale begins with a moment of quiet grace — a blessing written long before the pages are turned. Beneath soft lavender skies and drifting clouds, a joyous promise takes flight for Ambreen and Shehzad.',
    closingVerse: 'Where prayers meet destiny, beauty awakens.',
  },
  {
    roman: 'Chapter II',
    title: 'Two Names, One Celebration',
    script: 'Entwined in harmony',
    image: ASSETS.floralBouquet,
    imageAlt: 'Hand-tied bouquet of fresh deep red velvet roses and luminous soft cream hydrangeas on pearl silk',
    body: 'Like velvet red roses balanced by cloud-like cream hydrangeas, two names come together in celebration. Families smile a little brighter, lanterns warm the courtyard, and loved ones gather in spirit to wish them boundless happiness.',
    closingVerse: 'Two hearts honored as one timeless union.',
  },
  {
    roman: 'Chapter III',
    title: 'A Journey of Happiness',
    script: 'Through gardens of grace',
    image: ASSETS.enchantedGarden,
    imageAlt: 'Enchanted palace garden pathway overflowing with real red roses and cream hydrangeas beside carved marble arches',
    body: 'Ahead lies a winding garden path lit by laughter, patience, gratitude, and shared dreams. Every season brings fresh petals — quiet mornings of contentment, evenings of warmth, and memories built side by side.',
    closingVerse: 'May kindness walk beside them in every season.',
  },
  {
    roman: 'Chapter IV',
    title: 'A New Chapter Awaits',
    script: '17 January 2027',
    image: ASSETS.moonlitPalace,
    imageAlt: 'Moonlit fairytale palace reflected in a tranquil lake with glowing floating wish lanterns and red roses',
    body: 'With the wedding date set for 17 January 2027, the kingdom glows in anticipation. May the stars above witness a home filled with Barakah, serenity, unwavering support, and joy that deepens with every passing year.',
    closingVerse: 'The finest pages are just beginning.',
  },
];

export const Section06Storybook: React.FC<Section06StorybookProps> = ({
  relicFound,
  onDiscoverRelic,
}) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (nextIdx: number) => {
    const clamped = (nextIdx + CHAPTERS.length) % CHAPTERS.length;
    setDirection(nextIdx >= index ? 1 : -1);
    setIndex(clamped);
    audioEngine.playPageTurn();
  };

  const chapter = CHAPTERS[index];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') goTo(index + 1);
    if (e.key === 'ArrowLeft') goTo(index - 1);
  };

  return (
    <section
      id="story"
      aria-label="Our Fairytale Story"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* Hidden Relic #2 */}
      <div className="absolute left-5 bottom-12 sm:left-14 sm:bottom-20 z-20">
        <HiddenRelicSpot
          relicId="relic-story-butterfly"
          found={relicFound}
          onDiscover={onDiscoverRelic}
        />
      </div>

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="06"
          kicker="Interactive Storybook"
          scriptPhrase="Turn the Pages"
          title="Our Fairytale Story"
          description="A symbolic chronicle celebrating the joy, harmony, and blessings surrounding Ambreen and Shehzad."
        />

        {/* Chapter Tabs */}
        <div className="mb-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Storybook chapters"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)]"
          >
            {CHAPTERS.map((ch, i) => (
              <button
                key={ch.roman}
                role="tab"
                type="button"
                aria-selected={i === index}
                onClick={() => goTo(i)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  i === index
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {ch.roman}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Open Book Spread */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Fairytale storybook viewer. Use left and right arrow keys to turn pages."
          className="relative mx-auto max-w-5xl rounded-2xl royal-card overflow-hidden perspective-1200"
        >
          {/* Subtle Center Book Spine Shadow on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 z-20"
            style={{
              background:
                'linear-gradient(90deg, rgba(37,29,51,0.08) 0%, rgba(37,29,51,0.02) 45%, rgba(255,255,255,0.12) 50%, rgba(37,29,51,0.08) 100%)',
            }}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, rotateY: direction > 0 ? 14 : -14, x: direction * 24 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: direction > 0 ? -14 : 14, x: direction * -24 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[420px] sm:min-h-[470px]"
            >
              {/* Left Illustrated Plate Page */}
              <div className="relative min-h-[260px] lg:h-full overflow-hidden">
                <ResilientImage
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  className="h-full w-full object-cover"
                  fallbackTitle={chapter.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#191224]/75 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs text-white/90">
                  <span>{chapter.roman}</span>
                  <span className="tabular-nums">
                    Page {index + 1} of {CHAPTERS.length}
                  </span>
                </div>
              </div>

              {/* Right Narrative Page */}
              <div className="flex flex-col justify-between p-8 sm:p-12 bg-[var(--color-surface-elevated)]">
                <div>
                  <p className="text-xs tracking-[0.2em] text-[var(--color-ink-muted)]">
                    {chapter.roman}
                  </p>
                  <p className="mt-2 font-script text-3xl sm:text-4xl text-[var(--color-accent)] leading-none">
                    {chapter.script}
                  </p>
                  <h3 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-golden leading-tight">
                    {chapter.title}
                  </h3>

                  <div className="hairline-rule my-6" />

                  <p className="text-[15px] sm:text-base leading-[1.8] text-[var(--color-ink-muted)]">
                    {chapter.body}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="font-serif-display italic text-base text-[var(--color-ink)]">
                    &ldquo;{chapter.closingVerse}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Previous / Next Controls */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous storybook chapter"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs tabular-nums text-[var(--color-ink-muted)] px-2">
            {index + 1} / {CHAPTERS.length}
          </span>

          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next storybook chapter"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <span>Next Chapter</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
