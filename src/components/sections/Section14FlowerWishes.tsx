import React, { useState } from 'react';
import { Plus, Trash2, Sparkles, Shuffle } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { audioEngine } from '../../utils/audio';

interface FlowerOption {
  id: string;
  name: string;
  botanical: string;
  meaning: string;
  blessing: string;
  petalPrimary: string;
  petalSecondary: string;
  centerColor: string;
}

const FLOWERS: FlowerOption[] = [
  {
    id: 'rose',
    name: 'Deep Red Rose',
    botanical: 'Rosa gallica',
    meaning: 'Devotion & Deep Affection',
    blessing:
      'May your hearts stay ever warm and faithful — carrying the timeless depth and grace of fresh deep red velvet roses.',
    petalPrimary: '#8E1E2E',
    petalSecondary: '#B52C40',
    centerColor: '#5B0F1A',
  },
  {
    id: 'hydrangea',
    name: 'Cream Hydrangea',
    botanical: 'Hydrangea macrophylla',
    meaning: 'Gratitude & Abundance',
    blessing:
      'Like soft cream hydrangea petals gathered into one luminous bloom, may countless everyday mercies gather inside your home.',
    petalPrimary: '#F5EFE2',
    petalSecondary: '#E7DAC2',
    centerColor: '#C9B390',
  },
  {
    id: 'lily',
    name: 'White Lily',
    botanical: 'Lilium candidum',
    meaning: 'Purity & Renewal',
    blessing:
      'May 17 January 2027 open a serene new morning filled with sincerity, gentle understanding, and peace of mind.',
    petalPrimary: '#FFF9FC',
    petalSecondary: '#EAE1F5',
    centerColor: '#D4A558',
  },
  {
    id: 'tulip',
    name: 'Blush Tulip',
    botanical: 'Tulipa gesneriana',
    meaning: 'Joy & Warmth',
    blessing:
      'May your days together always feel bright and hopeful — smiling through every season side by side.',
    petalPrimary: '#E8AEC5',
    petalSecondary: '#F6DCE8',
    centerColor: '#9E5570',
  },
  {
    id: 'peony',
    name: 'Royal Peony',
    botanical: 'Paeonia lactiflora',
    meaning: 'Honor & Good Fortune',
    blessing:
      'Wishing Ambreen and Shehzad prosperity, mutual honor, and a marriage overflowing with laughter and happy milestones.',
    petalPrimary: '#C98A9E',
    petalSecondary: '#EBC8D4',
    centerColor: '#E9C679',
  },
  {
    id: 'jasmine',
    name: 'Star Jasmine',
    botanical: 'Jasminum officinale',
    meaning: 'Grace & Sweet Serenity',
    blessing:
      'May the quiet fragrance of kindness, patience, and heartfelt prayer grace every evening you share.',
    petalPrimary: '#FDFBF7',
    petalSecondary: '#DCEBFA',
    centerColor: '#C99B9B',
  },
];

const MAX_STEMS = 9;

interface BouquetStem {
  uid: string;
  flowerId: string;
}

export const Section14FlowerWishes: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('rose');
  const [stems, setStems] = useState<BouquetStem[]>([
    { uid: 'init-1', flowerId: 'rose' },
    { uid: 'init-2', flowerId: 'hydrangea' },
    { uid: 'init-3', flowerId: 'rose' },
    { uid: 'init-4', flowerId: 'hydrangea' },
  ]);

  const selected = FLOWERS.find((f) => f.id === selectedId) || FLOWERS[0];

  const handleSelectFlower = (id: string) => {
    setSelectedId(id);
    audioEngine.playChime();
  };

  const addStem = (flowerId: string) => {
    if (stems.length >= MAX_STEMS) return;
    setStems((prev) => [
      ...prev,
      { uid: `stem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, flowerId },
    ]);
    audioEngine.playSparkle();
  };

  const removeLast = () => {
    setStems((prev) => prev.slice(0, -1));
  };

  const shuffleBouquet = () => {
    const curated: BouquetStem[] = [
      { uid: `s-${Date.now()}-1`, flowerId: 'rose' },
      { uid: `s-${Date.now()}-2`, flowerId: 'hydrangea' },
      { uid: `s-${Date.now()}-3`, flowerId: 'jasmine' },
      { uid: `s-${Date.now()}-4`, flowerId: 'rose' },
      { uid: `s-${Date.now()}-5`, flowerId: 'peony' },
      { uid: `s-${Date.now()}-6`, flowerId: 'hydrangea' },
      { uid: `s-${Date.now()}-7`, flowerId: 'lily' },
    ];
    setStems(curated);
    audioEngine.playSparkle();
  };

  const clearBouquet = () => setStems([]);

  // Natural fanned stem coordinates inside the SVG bouquet
  const positions = [
    { x: 160, y: 120, r: 0, s: 1.15 },
    { x: 118, y: 132, r: -16, s: 1.05 },
    { x: 202, y: 132, r: 16, s: 1.05 },
    { x: 138, y: 92, r: -8, s: 1.0 },
    { x: 184, y: 92, r: 8, s: 1.0 },
    { x: 86, y: 158, r: -28, s: 0.96 },
    { x: 234, y: 158, r: 28, s: 0.96 },
    { x: 110, y: 108, r: -20, s: 0.9 },
    { x: 210, y: 108, r: 20, s: 0.9 },
  ];

  const renderBloom = (flower: FlowerOption) => {
    if (flower.id === 'hydrangea') {
      return (
        <g>
          {[
            [-11, -5],
            [11, -5],
            [-6, -13],
            [7, -12],
            [0, -2],
            [-10, 7],
            [10, 7],
            [0, 10],
          ].map(([dx, dy], i) => (
            <circle
              key={i}
              cx={dx}
              cy={dy}
              r="8.2"
              fill={i % 2 === 0 ? flower.petalPrimary : flower.petalSecondary}
              stroke="#cbbba0"
              strokeWidth="0.7"
            />
          ))}
        </g>
      );
    }

    if (flower.id === 'rose' || flower.id === 'peony') {
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx={Math.cos((deg * Math.PI) / 180) * 9}
              cy={Math.sin((deg * Math.PI) / 180) * 9}
              r="11"
              fill={flower.petalPrimary}
            />
          ))}
          {[30, 102, 174, 246, 318].map((deg) => (
            <circle
              key={deg}
              cx={Math.cos((deg * Math.PI) / 180) * 5.5}
              cy={Math.sin((deg * Math.PI) / 180) * 5.5}
              r="7.8"
              fill={flower.petalSecondary}
            />
          ))}
          <circle cx="0" cy="0" r="5" fill={flower.centerColor} />
        </g>
      );
    }

    return (
      <g>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-11"
            rx="7"
            ry="12"
            fill={flower.petalPrimary}
            stroke={flower.petalSecondary}
            strokeWidth="1"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill={flower.centerColor} />
      </g>
    );
  };

  return (
    <section
      id="flowers"
      aria-label="Flower Wishes Generator and Virtual Bouquet Creator"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="13"
          kicker="Botanical Blessings & Bouquet Studio"
          scriptPhrase="Gather Fresh Blossoms"
          title="Flower Wishes Generator"
          description="Select a flower to read its dedicated congratulations blessing for Ambreen & Shehzad, then bind your own hand-tied virtual bouquet."
        />

        {/* Flower Selection Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {FLOWERS.map((flower) => {
            const isSelected = flower.id === selectedId;
            return (
              <button
                key={flower.id}
                type="button"
                onClick={() => handleSelectFlower(flower.id)}
                aria-pressed={isSelected}
                className={`flex flex-col items-center p-4 rounded-xl border text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--color-surface-elevated)] border-[var(--color-accent)] ring-1 ring-[var(--color-accent)] shadow-sm -translate-y-0.5'
                    : 'bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-accent)]'
                }`}
              >
                <span
                  className="mb-2.5 h-8 w-8 rounded-full border border-black/15 shadow-inner"
                  style={{
                    background: `radial-gradient(circle at 35% 35%, ${flower.petalSecondary}, ${flower.petalPrimary})`,
                  }}
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-medium text-[var(--color-ink)]">
                  {flower.name}
                </span>
                <span className="text-[11px] text-[var(--color-ink-muted)] mt-0.5 italic">
                  {flower.botanical.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Blessing Reader + Real Rose/Hydrangea Studio Reference */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-2xl royal-card p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[var(--color-ink-muted)]">
                  {selected.botanical} &middot; {selected.meaning}
                </p>
                <h3 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-golden">
                  {selected.name}
                </h3>
                <div className="hairline-rule my-5" />
                <p className="font-serif-display italic text-xl sm:text-2xl leading-relaxed text-[var(--color-ink)]">
                  &ldquo;{selected.blessing}&rdquo;
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--color-border)] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => addStem(selected.id)}
                  disabled={stems.length >= MAX_STEMS}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[var(--color-rose-velvet)] text-white text-sm font-medium hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {stems.length >= MAX_STEMS
                      ? 'Bouquet Full (9 stems)'
                      : `Add ${selected.name} to Bouquet`}
                  </span>
                </button>
              </div>
            </div>

            <div className="relative h-52 overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <ResilientImage
                src={ASSETS.floralBouquet}
                alt="Freshly cut deep red velvet roses and soft cream hydrangeas tied with blush silk ribbon"
                className="h-full w-full object-cover"
                fallbackTitle="Signature Real-Flower Bouquet"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#191224]/75 to-transparent"
              />
              <p className="absolute bottom-3 left-4 right-4 text-xs text-white/92">
                Signature arrangement &middot; Real deep red roses &amp; soft cream hydrangeas
              </p>
            </div>
          </div>

          {/* Right Live Virtual Bouquet Canvas */}
          <div className="lg:col-span-6 rounded-2xl royal-card p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="font-serif-display text-2xl font-semibold text-golden">
                  Your Virtual Bouquet
                </h3>
                <p className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                  {stems.length} of {MAX_STEMS} stems wrapped in lilac silk
                </p>
              </div>
              <Sparkles className="w-5 h-5 text-[var(--color-rosegold-strong)]" />
            </div>

            <div className="relative flex-1 flex items-center justify-center min-h-[300px]">
              <svg
                viewBox="0 0 320 310"
                className="w-full max-w-[320px] h-auto"
                role="img"
                aria-label={`Custom virtual wedding bouquet containing ${stems.length} flower stems`}
              >
                {/* Eucalyptus foliage backdrop */}
                {stems.length > 0 && (
                  <g fill="#4c6b58" fillOpacity="0.88">
                    <ellipse cx="96" cy="136" rx="14" ry="30" transform="rotate(-38 96 136)" />
                    <ellipse cx="224" cy="136" rx="14" ry="30" transform="rotate(38 224 136)" />
                    <ellipse cx="122" cy="86" rx="11" ry="24" transform="rotate(-18 122 86)" />
                    <ellipse cx="198" cy="86" rx="11" ry="24" transform="rotate(18 198 86)" />
                    <ellipse cx="160" cy="70" rx="10" ry="22" />
                  </g>
                )}

                {/* Stems leading down to ribbon wrap */}
                {stems.map((stem, idx) => {
                  const p = positions[idx];
                  if (!p) return null;
                  return (
                    <line
                      key={`line-${stem.uid}`}
                      x1={p.x}
                      y1={p.y + 10}
                      x2={160 + (idx - stems.length / 2) * 4}
                      y2={278}
                      stroke="#3d5a48"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Soft Lavender & Pearl Paper Cone Wrap */}
                <path
                  d="M90 165 L160 286 L230 165 Q160 192 90 165 Z"
                  fill="#eae1f5"
                  stroke="#c99b9b"
                  strokeWidth="1.4"
                />
                <path
                  d="M112 178 L160 286 L208 178 Q160 198 112 178 Z"
                  fill="#fff9fc"
                  fillOpacity="0.85"
                />

                {/* Silk Bow Wrap */}
                <rect x="136" y="218" width="48" height="14" rx="4" fill="#c99b9b" />
                <path d="M154 232 L138 264 L148 260 L158 232 Z" fill="#b48085" />
                <path d="M166 232 L182 264 L172 260 L162 232 Z" fill="#b48085" />
                <circle cx="160" cy="225" r="7" fill="#8e1e2e" />

                {/* Arranged Flower Heads */}
                {stems.map((stem, idx) => {
                  const p = positions[idx];
                  const flower = FLOWERS.find((f) => f.id === stem.flowerId);
                  if (!p || !flower) return null;
                  return (
                    <g
                      key={stem.uid}
                      transform={`translate(${p.x}, ${p.y}) rotate(${p.r}) scale(${p.s})`}
                      className="transition-transform duration-500"
                    >
                      {renderBloom(flower)}
                    </g>
                  );
                })}

                {stems.length === 0 && (
                  <text
                    x="160"
                    y="140"
                    textAnchor="middle"
                    fill="var(--color-ink-muted)"
                    fontSize="13"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Select a flower to begin wrapping
                  </text>
                )}
              </svg>
            </div>

            <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={shuffleBouquet}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] cursor-pointer whitespace-nowrap"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Arrange Sample</span>
                </button>
                <button
                  type="button"
                  onClick={removeLast}
                  disabled={stems.length === 0}
                  className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[var(--color-border)] text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface)] disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  Undo Stem
                </button>
              </div>
              <button
                type="button"
                onClick={clearBouquet}
                disabled={stems.length === 0}
                aria-label="Clear bouquet"
                className="inline-flex items-center gap-1 min-h-[40px] px-3 py-2 rounded-lg text-xs text-[var(--color-ink-muted)] hover:text-rose-600 disabled:opacity-40 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
