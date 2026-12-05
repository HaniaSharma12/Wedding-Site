import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { SectionHeading } from '../shared/SectionHeading';
import { audioEngine } from '../../utils/audio';

interface HeartWish {
  id: string;
  scriptTitle: string;
  sender: string;
  relation: string;
  message: string;
  hiddenNote: string;
  variant: 'monograph' | 'lavender' | 'sky' | 'blush' | 'roseframe' | 'hydrangea';
  spanClass: string;
}

const HEART_WISHES: HeartWish[] = [
  {
    id: 'w1',
    scriptTitle: 'Forever Serene',
    sender: 'Family & Elders',
    relation: 'Warmest Blessings',
    message:
      'Heartiest congratulations on the fixing of your wedding date. May your home be a garden of serenity where gentle words, faith, and laughter flourish every day.',
    hiddenNote: 'Blessed be 17 January 2027 and every dawn thereafter.',
    variant: 'monograph',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'w2',
    scriptTitle: 'Radiant Joy',
    sender: 'Dear Friends',
    relation: 'Celebrating You Both',
    message:
      'So overjoyed to mark 17 January 2027 on our calendars! Wishing Ambreen and Shehzad a lifetime of bright mornings and effortless companionship.',
    hiddenNote: 'Here is to endless smiles and unforgettable memories.',
    variant: 'lavender',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'w3',
    scriptTitle: 'Grace & Kindness',
    sender: 'With Affection',
    relation: 'Sincere Prayers',
    message:
      'May each year draw you closer in understanding, patience, and tenderness — like deep red roses kept safe among soft cream hydrangeas.',
    hiddenNote: 'Kindness turns every ordinary day into a fairytale.',
    variant: 'blush',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'w4',
    scriptTitle: 'Starlit Harmony',
    sender: 'Well-Wishers',
    relation: 'From Near & Far',
    message:
      'Even across miles, our hearts celebrate with you. May Allah fill your union with Barakah, good health, warmth, and abundant happiness.',
    hiddenNote: 'Every star shines a little warmer tonight.',
    variant: 'sky',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'w5',
    scriptTitle: 'Timeless Promise',
    sender: 'Loving Circle',
    relation: 'Royal Wishes',
    message:
      'Two gracious souls stepping into a beautiful beginning. May your marriage always remain your quiet harbor and greatest source of joy.',
    hiddenNote: 'Cherish each chapter together.',
    variant: 'hydrangea',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'w6',
    scriptTitle: 'Abundant Peace',
    sender: 'Heartfelt Note',
    relation: 'Looking Ahead',
    message:
      'May the anticipation leading up to 17 January 2027 be just as magical as the celebration itself, bringing both families together in joy, harmony, and gratitude.',
    hiddenNote: 'A toast in prayers to Ambreen & Shehzad.',
    variant: 'roseframe',
    spanClass: 'md:col-span-12',
  },
];

export const Section09HeartWishes: React.FC = () => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
    audioEngine.playChime();
  };

  const getVariantStyle = (variant: HeartWish['variant']) => {
    switch (variant) {
      case 'monograph':
        return 'bg-[var(--color-surface-elevated)] border border-[var(--color-border-strong)]';
      case 'lavender':
        return 'bg-[var(--color-lilac)]/70 border border-[var(--color-border)]';
      case 'blush':
        return 'bg-[var(--color-blush)]/65 border border-[var(--color-rosegold)]/40';
      case 'sky':
        return 'bg-[var(--color-sky)]/65 border border-[var(--color-border)]';
      case 'hydrangea':
        return 'bg-[var(--color-surface-elevated)] border border-[var(--color-rosegold)]/55';
      case 'roseframe':
        return 'bg-gradient-to-r from-[var(--color-lavender)]/45 via-[var(--color-surface-elevated)] to-[var(--color-blush)]/45 border border-[var(--color-rosegold)]/60';
    }
  };

  return (
    <section
      id="heart-wishes"
      aria-label="Wishes From the Heart"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[var(--color-surface)]/65"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="09"
          kicker="Curated Notes"
          scriptPhrase="Sent With Love"
          title="Wishes From the Heart"
          description="Tap any keepsake note to unfold a quiet postscript congratulating Ambreen and Shehzad on their fixed wedding date."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {HEART_WISHES.map((wish, idx) => {
            const isOpen = Boolean(revealed[wish.id]);
            return (
              <motion.article
                key={wish.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`${wish.spanClass} rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5 ${getVariantStyle(
                  wish.variant
                )}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <p className="font-script text-3xl text-[var(--color-rosegold-strong)] leading-none">
                      {wish.scriptTitle}
                    </p>
                    <Heart
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isOpen
                          ? 'text-[var(--color-rose-velvet)] fill-[var(--color-rose-velvet)]'
                          : 'text-[var(--color-rosegold)]'
                      }`}
                    />
                  </div>

                  <p
                    className={`leading-[1.75] text-[var(--color-ink)] ${
                      wish.variant === 'monograph' || wish.variant === 'roseframe'
                        ? 'font-serif-display text-xl sm:text-2xl font-normal'
                        : 'text-[15px]'
                    }`}
                  >
                    &ldquo;{wish.message}&rdquo;
                  </p>

                  {isOpen && (
                    <div className="mt-4 pt-3.5 border-t border-[var(--color-rosegold)]/40 flex items-start gap-2 text-xs sm:text-sm italic text-[var(--color-accent)]">
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[var(--color-rose-velvet)]" />
                      <span>{wish.hiddenNote}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[var(--color-ink-muted)]">
                    <span className="font-medium text-[var(--color-ink)]">{wish.sender}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      &middot;
                    </span>
                    <span>{wish.relation}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleReveal(wish.id)}
                    aria-expanded={isOpen}
                    className="text-xs font-medium text-[var(--color-accent)] hover:underline underline-offset-4 cursor-pointer min-h-[34px] px-1"
                  >
                    {isOpen ? 'Hide note' : 'Reveal note'}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
