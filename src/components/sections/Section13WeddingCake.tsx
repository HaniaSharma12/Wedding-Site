import React, { useEffect, useRef, useState } from 'react';
import { Flame, RotateCcw, Sparkles, Check } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { HiddenRelicSpot } from '../shared/HiddenRelicSpot';
import { audioEngine } from '../../utils/audio';

interface Section13WeddingCakeProps {
  onCelebrate: (message?: string) => void;
  relicFound: boolean;
  onDiscoverRelic: (id: string) => void;
}

type DecorationKey = 'roses' | 'hydrangeas' | 'pearls' | 'topper';

const DECORATIONS: { key: DecorationKey; label: string; detail: string }[] = [
  { key: 'roses', label: 'Deep Red Roses', detail: 'Fresh garden velvet blooms' },
  { key: 'hydrangeas', label: 'Cream Hydrangeas', detail: 'Soft ivory petal clusters' },
  { key: 'pearls', label: 'Pearl Garlands', detail: 'Delicate sugar-pearl swags' },
  { key: 'topper', label: 'A & S Monogram', detail: 'Rose-gold royal crest' },
];

export const Section13WeddingCake: React.FC<Section13WeddingCakeProps> = ({
  onCelebrate,
  relicFound,
  onDiscoverRelic,
}) => {
  const [decos, setDecos] = useState<Record<DecorationKey, boolean>>({
    roses: true,
    hydrangeas: false,
    pearls: false,
    topper: false,
  });
  const [candles, setCandles] = useState<boolean[]>([false, false, false, false, false]);
  const celebratedRef = useRef(false);

  const decoCount = Object.values(decos).filter(Boolean).length;
  const litCount = candles.filter(Boolean).length;
  const isComplete = decoCount === DECORATIONS.length && litCount === candles.length;

  useEffect(() => {
    if (isComplete && !celebratedRef.current) {
      celebratedRef.current = true;
      audioEngine.playCelebration();
      onCelebrate(
        'The royal wedding cake for Ambreen & Shehzad is adorned with deep red roses, soft cream hydrangeas, and glowing candlelight!'
      );
    }
    if (!isComplete) {
      celebratedRef.current = false;
    }
  }, [isComplete, onCelebrate]);

  const toggleDeco = (key: DecorationKey) => {
    setDecos((prev) => ({ ...prev, [key]: !prev[key] }));
    audioEngine.playChime();
  };

  const toggleCandle = (idx: number) => {
    setCandles((prev) => prev.map((lit, i) => (i === idx ? !lit : lit)));
    audioEngine.playSparkle();
  };

  const lightAllCandles = () => {
    setCandles([true, true, true, true, true]);
    audioEngine.playSparkle();
  };

  const finishAll = () => {
    setDecos({ roses: true, hydrangeas: true, pearls: true, topper: true });
    setCandles([true, true, true, true, true]);
  };

  const resetCake = () => {
    setDecos({ roses: true, hydrangeas: false, pearls: false, topper: false });
    setCandles([false, false, false, false, false]);
    celebratedRef.current = false;
    audioEngine.playPageTurn();
  };

  const renderRoseCluster = (cx: number, cy: number, scale = 1) => (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} aria-hidden="true">
      <ellipse cx="-10" cy="4" rx="7" ry="4" fill="#3f5d4b" transform="rotate(-28 -10 4)" />
      <ellipse cx="10" cy="5" rx="7" ry="4" fill="#4f725d" transform="rotate(24 10 5)" />
      <circle cx="0" cy="0" r="8.5" fill="#7c1625" />
      <circle cx="-1.5" cy="-1" r="6" fill="#9b1e31" />
      <path d="M-3 1C-3 -3 3 -4 4 0C4 3 0 4 -2 2" fill="none" stroke="#c74357" strokeWidth="1.2" />
    </g>
  );

  const renderHydrangeaCluster = (cx: number, cy: number, scale = 1) => (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} aria-hidden="true">
      {[
        [-5, -3],
        [4, -4],
        [0, 0],
        [-6, 3],
        [5, 3],
        [0, -6],
      ].map(([dx, dy], i) => (
        <circle
          key={i}
          cx={dx}
          cy={dy}
          r="4.2"
          fill={i % 2 === 0 ? '#faf4e8' : '#f1e6d2'}
          stroke="#d6c5ad"
          strokeWidth="0.55"
        />
      ))}
    </g>
  );

  return (
    <section
      id="cake"
      aria-label="Interactive Wedding Cake"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[var(--color-surface)]/65 overflow-hidden"
    >
      {/* Hidden Relic #5 */}
      <div className="absolute left-5 top-12 sm:left-14 sm:top-16 z-20">
        <HiddenRelicSpot
          relicId="relic-cake-heart"
          found={relicFound}
          onDiscover={onDiscoverRelic}
        />
      </div>

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="12"
          kicker="Interactive Patisserie"
          scriptPhrase="Dress the Tiers & Make a Wish"
          title="Interactive Royal Wedding Cake"
          description="Adorn all three pearl buttercream tiers with fresh botanical finishes and light every candle to celebrate Ambreen & Shehzad's fixed wedding date."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Multi-Tier Cake Canvas */}
          <div className="lg:col-span-7 rounded-2xl royal-card p-6 sm:p-10 flex flex-col items-center justify-between relative overflow-hidden">
            {/* Soft warm candlelight ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-56 w-80 rounded-full blur-3xl transition-opacity duration-700"
              style={{
                opacity: 0.12 + litCount * 0.14,
                background:
                  'radial-gradient(circle, rgba(255,216,138,0.85) 0%, rgba(246,220,232,0.45) 55%, transparent 80%)',
              }}
            />

            <div className="relative w-full max-w-md mx-auto">
              <svg
                viewBox="0 0 420 410"
                className="w-full h-auto drop-shadow-[0_14px_26px_rgba(37,29,51,0.12)]"
                role="img"
                aria-label={`Three-tier royal wedding cake with ${decoCount} decorations and ${litCount} of 5 candles lit`}
              >
                <defs>
                  <linearGradient id="tierGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#efe7f4" />
                    <stop offset="35%" stopColor="#fff9fc" />
                    <stop offset="72%" stopColor="#fdf6fa" />
                    <stop offset="100%" stopColor="#e5d9ee" />
                  </linearGradient>
                  <linearGradient id="standGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#b07c80" />
                    <stop offset="50%" stopColor="#e5c2c4" />
                    <stop offset="100%" stopColor="#9f6c70" />
                  </linearGradient>
                </defs>

                {/* Monogram Topper */}
                {decos.topper && (
                  <g>
                    <line x1="210" y1="90" x2="210" y2="122" stroke="#c99b9b" strokeWidth="2.5" />
                    <circle
                      cx="210"
                      cy="62"
                      r="30"
                      fill="#fff9fc"
                      fillOpacity="0.92"
                      stroke="#c99b9b"
                      strokeWidth="2.4"
                    />
                    <circle
                      cx="210"
                      cy="62"
                      r="25"
                      fill="none"
                      stroke="#dcc8f0"
                      strokeWidth="1"
                    />
                    <text
                      x="210"
                      y="68"
                      textAnchor="middle"
                      fill="#8e1e2e"
                      fontFamily="Cormorant Garamond, serif"
                      fontStyle="italic"
                      fontSize="20"
                      fontWeight="600"
                    >
                      A &amp; S
                    </text>
                  </g>
                )}

                {/* 5 Interactive Candles on Top Tier */}
                {[162, 184, 210, 236, 258].map((x, i) => {
                  const isLit = candles[i];
                  const topY = i === 2 ? 98 : 106;
                  return (
                    <g
                      key={i}
                      onClick={() => toggleCandle(i)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={isLit ? `Candle ${i + 1} lit. Click to blow out.` : `Click to light candle ${i + 1}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleCandle(i);
                        }
                      }}
                    >
                      {/* Invisible generous click hitbox */}
                      <rect x={x - 10} y={topY - 26} width="20" height="58" fill="transparent" />
                      {/* Wax Body */}
                      <rect
                        x={x - 3.5}
                        y={topY}
                        width="7"
                        height={136 - topY}
                        rx="2"
                        fill={i % 2 === 0 ? '#f6dce8' : '#dcc8f0'}
                        stroke="#c99b9b"
                        strokeWidth="0.7"
                      />
                      {/* Wick */}
                      <line x1={x} y1={topY} x2={x} y2={topY - 5} stroke="#4a3d52" strokeWidth="1.2" />
                      {/* Animated Flame */}
                      {isLit && (
                        <g className="animate-flame" style={{ transformOrigin: `${x}px ${topY - 5}px` }}>
                          <circle cx={x} cy={topY - 12} r="13" fill="#ffd97d" fillOpacity="0.28" />
                          <path
                            d={`M${x} ${topY - 22} C${x + 6} ${topY - 13} ${x + 5} ${topY - 6} ${x} ${topY - 5} C${x - 5} ${topY - 6} ${x - 6} ${topY - 13} ${x} ${topY - 22} Z`}
                            fill="#ffae34"
                          />
                          <path
                            d={`M${x} ${topY - 17} C${x + 3} ${topY - 12} ${x + 2.5} ${topY - 7} ${x} ${topY - 6.5} C${x - 2.5} ${topY - 7} ${x - 3} ${topY - 12} ${x} ${topY - 17} Z`}
                            fill="#fff6cc"
                          />
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Tier 1 (Top) */}
                <g>
                  <rect
                    x="144"
                    y="134"
                    width="132"
                    height="62"
                    rx="10"
                    fill="url(#tierGrad)"
                    stroke="#d2c2df"
                    strokeWidth="1.2"
                  />
                  <ellipse cx="210" cy="134" rx="66" ry="11" fill="#fff9fc" stroke="#d2c2df" strokeWidth="1" />
                  <path d="M144 188 Q210 198 276 188" fill="none" stroke="#c99b9b" strokeWidth="2.5" />
                </g>

                {/* Tier 2 (Middle) */}
                <g>
                  <rect
                    x="102"
                    y="196"
                    width="216"
                    height="72"
                    rx="12"
                    fill="url(#tierGrad)"
                    stroke="#d2c2df"
                    strokeWidth="1.2"
                  />
                  <ellipse cx="210" cy="196" rx="108" ry="13" fill="#fff9fc" stroke="#d2c2df" strokeWidth="1" />
                  <path d="M102 260 Q210 272 318 260" fill="none" stroke="#c99b9b" strokeWidth="2.8" />
                </g>

                {/* Tier 3 (Bottom) */}
                <g>
                  <rect
                    x="58"
                    y="268"
                    width="304"
                    height="82"
                    rx="14"
                    fill="url(#tierGrad)"
                    stroke="#d2c2df"
                    strokeWidth="1.2"
                  />
                  <ellipse cx="210" cy="268" rx="152" ry="15" fill="#fff9fc" stroke="#d2c2df" strokeWidth="1" />
                  <path d="M58 342 Q210 356 362 342" fill="none" stroke="#c99b9b" strokeWidth="3" />
                </g>

                {/* Optional Pearl Garlands */}
                {decos.pearls && (
                  <g fill="#f6f0e4" stroke="#c99b9b" strokeWidth="0.65">
                    {/* Middle tier swags */}
                    {[120, 140, 160, 180, 200, 220, 240, 260, 280, 300].map((px, i) => (
                      <circle key={`m-${i}`} cx={px} cy={222 + Math.sin(i * 1.1) * 9} r="3.1" />
                    ))}
                    {/* Bottom tier swags */}
                    {[78, 98, 118, 138, 158, 178, 198, 218, 238, 258, 278, 298, 318, 338].map((px, i) => (
                      <circle key={`b-${i}`} cx={px} cy={302 + Math.sin(i * 0.95) * 11} r="3.4" />
                    ))}
                  </g>
                )}

                {/* Optional Soft Cream Hydrangeas */}
                {decos.hydrangeas && (
                  <g>
                    {renderHydrangeaCluster(158, 192, 1.05)}
                    {renderHydrangeaCluster(258, 193, 1.0)}
                    {renderHydrangeaCluster(128, 262, 1.25)}
                    {renderHydrangeaCluster(292, 263, 1.2)}
                    {renderHydrangeaCluster(210, 268, 1.15)}
                    {renderHydrangeaCluster(90, 340, 1.3)}
                    {renderHydrangeaCluster(330, 340, 1.3)}
                  </g>
                )}

                {/* Optional Deep Red Velvet Roses */}
                {decos.roses && (
                  <g>
                    {renderRoseCluster(210, 194, 1.05)}
                    {renderRoseCluster(178, 196, 0.85)}
                    {renderRoseCluster(240, 195, 0.85)}
                    {renderRoseCluster(154, 266, 1.1)}
                    {renderRoseCluster(266, 266, 1.1)}
                    {renderRoseCluster(120, 342, 1.2)}
                    {renderRoseCluster(210, 346, 1.25)}
                    {renderRoseCluster(300, 342, 1.2)}
                  </g>
                )}

                {/* Rose-Gold Pedestal Stand */}
                <ellipse cx="210" cy="354" rx="172" ry="16" fill="url(#standGrad)" />
                <path d="M188 366 L196 392 L224 392 L232 366 Z" fill="url(#standGrad)" />
                <ellipse cx="210" cy="395" rx="68" ry="10" fill="url(#standGrad)" />
              </svg>
            </div>

            <div className="mt-4 w-full flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--color-border)] text-xs text-[var(--color-ink-muted)]">
              <span className="tabular-nums">
                Decorations: {decoCount}/{DECORATIONS.length} &middot; Candles lit: {litCount}/
                {candles.length}
              </span>
              {isComplete ? (
                <span className="font-medium text-[var(--color-rose-velvet)] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Cake complete!</span>
                </span>
              ) : (
                <span>Tip: click any candle directly on the cake</span>
              )}
            </div>
          </div>

          {/* Right Controls & Real Conservatory Cake Still Life */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl royal-card p-6 space-y-4">
              <h3 className="font-serif-display text-2xl font-semibold text-golden">
                Decorate &amp; Light Candles
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {DECORATIONS.map((item) => {
                  const active = decos[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggleDeco(item.key)}
                      aria-pressed={active}
                      className={`flex items-center justify-between gap-3 min-h-[48px] px-4 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--color-surface)] border-[var(--color-accent)]'
                          : 'bg-[var(--color-bg)] border-[var(--color-border)] hover:border-[var(--color-accent)]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--color-ink)]">{item.label}</p>
                        <p className="text-xs text-[var(--color-ink-muted)]">{item.detail}</p>
                      </div>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          active
                            ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white'
                            : 'border-[var(--color-border-strong)]'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={lightAllCandles}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[var(--color-rose-velvet)] text-white text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <Flame className="w-4 h-4" />
                  <span>Light All Candles</span>
                </button>
                <button
                  type="button"
                  onClick={finishAll}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[var(--color-accent)] text-white text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Complete</span>
                </button>
                <button
                  type="button"
                  onClick={resetCake}
                  aria-label="Reset wedding cake"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg border border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Real Fresh-Flower Conservatory Inspiration Photo */}
            <div className="relative flex-1 min-h-[200px] overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <ResilientImage
                src={ASSETS.royalFloralCake}
                alt="Pearl-white buttercream cake dressed with real fresh deep red velvet roses and soft cream hydrangea florets in a sunlit conservatory"
                className="h-full w-full object-cover"
                fallbackTitle="Fresh Floral Cake Inspiration"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#191224]/75 to-transparent"
              />
              <p className="absolute bottom-3 left-4 right-4 text-xs text-white/92">
                Real deep red roses &amp; soft cream hydrangeas &middot; Conservatory edition
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
