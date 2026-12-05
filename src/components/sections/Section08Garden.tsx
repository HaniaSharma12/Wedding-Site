import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { HiddenRelicSpot } from '../shared/HiddenRelicSpot';
import { audioEngine } from '../../utils/audio';

interface Section08GardenProps {
  relicFound: boolean;
  onDiscoverRelic: (id: string) => void;
}

interface GardenSpot {
  id: string;
  name: string;
  subtitle: string;
  blessing: string;
  x: number;
  y: number;
}

const GARDEN_SPOTS: GardenSpot[] = [
  {
    id: 'velvet-rose',
    name: 'Deep Red Velvet Rose',
    subtitle: 'Left garden border',
    blessing:
      'May your devotion bloom rich and steadfast — deep red petals warming every season of your shared home.',
    x: 16,
    y: 78,
  },
  {
    id: 'cream-hydrangea',
    name: 'Soft Cream Hydrangea',
    subtitle: 'Beside the stone balustrade',
    blessing:
      'Composed of countless delicate florets, cream hydrangeas carry wishes for heartfelt gratitude, abundance, and unity.',
    x: 42,
    y: 52,
  },
  {
    id: 'marble-arch',
    name: 'Lavender Mist Archway',
    subtitle: 'Palace colonnade',
    blessing:
      'Every doorway you step through together holds quiet promise — may patience and laughter greet you beyond each arch.',
    x: 24,
    y: 26,
  },
  {
    id: 'monarch-butterfly',
    name: 'Garden Butterfly',
    subtitle: 'Hovering above the blooms',
    blessing:
      'A whisper of joyful transformation — celebrating the bright new chapter unfolding on 17 January 2027.',
    x: 74,
    y: 48,
  },
  {
    id: 'stone-pathway',
    name: 'Rose-Lined Pathway',
    subtitle: 'Center courtyard walk',
    blessing:
      'May your footsteps always stay gentle and side by side, lit by peace, mercy, and mutual respect.',
    x: 56,
    y: 78,
  },
];

export const Section08Garden: React.FC<Section08GardenProps> = ({
  relicFound,
  onDiscoverRelic,
}) => {
  const [activeId, setActiveId] = useState<string>(GARDEN_SPOTS[0].id);
  const [visitedIds, setVisitedIds] = useState<string[]>([GARDEN_SPOTS[0].id]);
  const [pulseId, setPulseId] = useState<string | null>(null);

  const activeSpot = GARDEN_SPOTS.find((s) => s.id === activeId) || GARDEN_SPOTS[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    setPulseId(id);
    if (!visitedIds.includes(id)) {
      setVisitedIds((prev) => [...prev, id]);
    }
    audioEngine.playChime();
    window.setTimeout(() => setPulseId((cur) => (cur === id ? null : cur)), 650);
  };

  return (
    <section
      id="garden"
      aria-label="The Enchanted Garden"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="08"
          kicker="Botanical Sanctuary"
          scriptPhrase="Wander Among the Blooms"
          title="The Enchanted Garden"
          description="Click the glowing botanical markers among the fresh deep red roses and soft cream hydrangeas to awaken hidden garden blessings."
        />

        {/* Interactive Panoramic Garden Scene */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[340px] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-xl">
          <ResilientImage
            src={ASSETS.enchantedGarden}
            alt="Enchanted palace courtyard pathway bordered by real deep red roses, voluminous soft cream hydrangeas, marble arches, and fluttering butterflies"
            className="h-full w-full object-cover"
            fallbackTitle="The Enchanted Rose & Hydrangea Garden"
          />

          {/* Soft ambient twilight vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191224]/55 via-transparent to-[#191224]/15"
          />

          {/* Subtle glowing floating petals & butterflies */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              { left: '14%', top: '34%', delay: '0s' },
              { left: '52%', top: '26%', delay: '1.3s' },
              { left: '84%', top: '32%', delay: '2.2s' },
              { left: '34%', top: '64%', delay: '0.8s' },
              { left: '66%', top: '68%', delay: '1.9s' },
            ].map((glow, i) => (
              <span
                key={i}
                className="absolute h-2.5 w-2.5 rounded-full bg-[#fff5db] blur-[1px] animate-twinkle"
                style={{ left: glow.left, top: glow.top, animationDelay: glow.delay }}
              />
            ))}

            <div className="hidden sm:block absolute left-[62%] top-[30%] animate-float-slow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="animate-wing">
                <path
                  d="M12 10.5C10.4 6.2 5.8 3.6 3.2 6C0.8 8.2 2.2 12.2 6 13.1C3.3 14.1 2.8 17 4.9 18.4C7 19.7 10.3 17.7 12 14.3C13.7 17.7 17 19.7 19.1 18.4C21.2 17 20.7 14.1 18 13.1C21.8 12.2 23.2 8.2 20.8 6C18.2 3.6 13.6 6.2 12 10.5Z"
                  fill="#F6DCE8"
                  stroke="#FFF9FC"
                  strokeWidth="0.8"
                />
              </svg>
            </div>
          </div>

          {/* Hidden Relic #3 nestled in the bottom right roses */}
          <div className="absolute right-3 bottom-3 sm:right-6 sm:bottom-5 z-20">
            <HiddenRelicSpot
              relicId="relic-garden-heart"
              found={relicFound}
              onDiscover={onDiscoverRelic}
            />
          </div>

          {/* Interactive Clickable Botanical Hotspots */}
          {GARDEN_SPOTS.map((spot, idx) => {
            const isActive = spot.id === activeId;
            const isVisited = visitedIds.includes(spot.id);
            const isPulsing = pulseId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleSelect(spot.id)}
                aria-label={`Inspect ${spot.name}`}
                aria-pressed={isActive}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full cursor-pointer z-10"
              >
                {isPulsing && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-white/75 scale-150 opacity-0 transition-all duration-700"
                  />
                )}
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-semibold tabular-nums shadow-lg transition-transform duration-200 group-hover:scale-115 ${
                    isActive
                      ? 'bg-[#8e1e2e] border-white text-white scale-110'
                      : isVisited
                      ? 'bg-white/95 border-[#c99b9b] text-[#251d33]'
                      : 'bg-[#fff9fc]/90 border-white text-[#251d33]'
                  }`}
                >
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Botanical Blessing Panel + Quick Selector */}
        <div className="mt-6 rounded-2xl royal-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
              <span>{activeSpot.subtitle}</span>
              <span aria-hidden="true">&middot;</span>
              <span className="tabular-nums">
                Explored {visitedIds.length} of {GARDEN_SPOTS.length}
              </span>
            </div>
            <h3 className="mt-1.5 font-serif-display text-2xl sm:text-3xl font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--gold-solid)] shrink-0" />
              <span className="text-golden">{activeSpot.name}</span>
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              &ldquo;{activeSpot.blessing}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0 md:max-w-xs md:justify-end">
            {GARDEN_SPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleSelect(spot.id)}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  spot.id === activeId
                    ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white'
                    : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)]'
                }`}
              >
                {idx + 1}. {spot.name.split(' ').slice(-1)[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
