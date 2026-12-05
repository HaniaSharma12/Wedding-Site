import React, { useEffect, useState } from 'react';
import { Send, Info, Sparkles } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { audioEngine } from '../../utils/audio';

interface LanternItem {
  id: string;
  wish: string;
  tone: 'amber' | 'rose' | 'lavender';
  left: number;
  top: number;
  duration: number;
  scale: number;
}

const STORAGE_KEY = 'ambreen_shehzad_lanterns_v1';
const MAX_WISH = 90;

const TONE_MAP: Record<
  LanternItem['tone'],
  { label: string; glow: string; body: string; rim: string }
> = {
  amber: {
    label: 'Warm Amber',
    glow: 'rgba(255, 206, 122, 0.7)',
    body: 'linear-gradient(180deg, #ffd894 0%, #f4a454 65%, #c4682b 100%)',
    rim: '#fff4d6',
  },
  rose: {
    label: 'Rose Pearl',
    glow: 'rgba(246, 192, 212, 0.72)',
    body: 'linear-gradient(180deg, #ffe9f1 0%, #e7a4be 65%, #a85474 100%)',
    rim: '#fff9fc',
  },
  lavender: {
    label: 'Soft Lavender',
    glow: 'rgba(220, 200, 240, 0.72)',
    body: 'linear-gradient(180deg, #f5eeff 0%, #c9b0e8 65%, #7e66a8 100%)',
    rim: '#ffffff',
  },
};

const AMBIENT_LANTERNS: LanternItem[] = [
  { id: 'amb-1', wish: 'Endless peace & Barakah', tone: 'amber', left: 18, top: 34, duration: 6.2, scale: 0.92 },
  { id: 'amb-2', wish: 'Joy on 17 January 2027', tone: 'rose', left: 48, top: 24, duration: 7.4, scale: 1.05 },
  { id: 'amb-3', wish: 'A lifetime of kindness', tone: 'lavender', left: 78, top: 32, duration: 6.8, scale: 0.88 },
];

export const Section15WishLanterns: React.FC = () => {
  const [lanterns, setLanterns] = useState<LanternItem[]>(AMBIENT_LANTERNS);
  const [wishText, setWishText] = useState('');
  const [tone, setTone] = useState<LanternItem['tone']>('amber');
  const [selectedLantern, setSelectedLantern] = useState<LanternItem | null>(AMBIENT_LANTERNS[1]);
  const [error, setError] = useState<string | null>(null);
  const [risingId, setRisingId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LanternItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLanterns([...AMBIENT_LANTERNS, ...parsed.slice(-9)]);
        }
      }
    } catch {
      // ignore storage issues
    }
  }, []);

  const handleRelease = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = wishText.trim();
    if (cleaned.length < 3) {
      setError('Write a short wish (at least 3 characters) before releasing.');
      return;
    }

    const id = `user-l-${Date.now()}`;
    const nextLantern: LanternItem = {
      id,
      wish: cleaned,
      tone,
      left: 14 + Math.floor(Math.random() * 72),
      top: 18 + Math.floor(Math.random() * 44),
      duration: 5.5 + Math.random() * 2.5,
      scale: 0.92 + Math.random() * 0.22,
    };

    const userOnes = lanterns.filter((l) => l.id.startsWith('user-l-')).slice(-8);
    const updatedUser = [...userOnes, nextLantern];
    setLanterns([...AMBIENT_LANTERNS, ...updatedUser]);
    setSelectedLantern(nextLantern);
    setRisingId(id);
    setWishText('');
    setError(null);
    audioEngine.playSparkle();

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    } catch {
      // ignore quota errors
    }

    window.setTimeout(() => setRisingId((cur) => (cur === id ? null : cur)), 1400);
  };

  return (
    <section
      id="lanterns"
      aria-label="Magical Wish Lanterns"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-[#2b101e] text-white"
    >
      {/* Night-sky Palace & Real Moonlit Roses Background */}
      <div className="absolute inset-0">
        <ResilientImage
          src={ASSETS.moonlitPalace}
          alt="Moonlit fairytale palace reflected in a tranquil lake with floating silk wish lanterns and fresh deep red roses"
          className="h-full w-full object-cover opacity-55"
          fallbackTitle="Starry Lantern Sky"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2b101e]/85 via-[#3d172b]/58 to-[#250d1a]/94"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          number="14"
          kicker="Nocturnal Sky"
          scriptPhrase="Send a Light Above"
          title="Magical Wish Lanterns"
          description="Compose a short prayer or congratulatory blessing for Ambreen & Shehzad’s fixed wedding date and release an illuminated silk lantern into the starry rose sky."
          light
        />

        {/* Interactive Sky Canvas */}
        <div className="relative h-[360px] sm:h-[430px] w-full rounded-2xl overflow-hidden border border-white/20 bg-[#230c18]/48 backdrop-blur-[2px]">
          {/* Twinkling Stars */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {[
              [8, 12], [22, 18], [35, 9], [52, 14], [66, 11],
              [84, 16], [91, 28], [14, 42], [41, 38], [73, 44],
            ].map(([x, y], i) => (
              <span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#fff5db] animate-twinkle"
                style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.45}s` }}
              />
            ))}
          </div>

          {/* Floating Drifting Cloud Veil */}
          <div
            aria-hidden="true"
            className="animate-cloud-slow pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#54203b]/65 to-transparent blur-2xl"
          />

          {/* Interactive Released Lanterns */}
          {lanterns.map((lantern) => {
            const palette = TONE_MAP[lantern.tone];
            const isSelected = selectedLantern?.id === lantern.id;
            const isRising = risingId === lantern.id;
            return (
              <button
                key={lantern.id}
                type="button"
                onClick={() => {
                  setSelectedLantern(lantern);
                  audioEngine.playChime();
                }}
                aria-label={`Read lantern wish: ${lantern.wish}`}
                style={{
                  left: `${lantern.left}%`,
                  top: `${isRising ? 85 : lantern.top}%`,
                  transform: `translate(-50%, -50%) scale(${lantern.scale})`,
                  transition: 'top 1.35s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s ease',
                }}
                className="group absolute flex flex-col items-center cursor-pointer focus-visible:z-20 hover:z-20"
              >
                <div
                  className="animate-float-slow relative flex flex-col items-center"
                  style={{ animationDuration: `${lantern.duration}s` }}
                >
                  {/* Lantern Glow Halo */}
                  <span
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-full blur-xl transition-opacity"
                    style={{
                      backgroundColor: palette.glow,
                      opacity: isSelected ? 0.9 : 0.45,
                    }}
                  />
                  {/* Silk Lantern Silhouette */}
                  <span
                    className={`relative block h-14 w-11 sm:h-16 sm:w-12 rounded-t-[22px] rounded-b-[10px] border transition-transform group-hover:scale-110 ${
                      isSelected ? 'border-white ring-2 ring-white/60' : 'border-white/45'
                    }`}
                    style={{ background: palette.body }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 bottom-1.5 h-2 rounded-full opacity-90"
                      style={{ backgroundColor: palette.rim }}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 h-1.5 w-5 rounded-b bg-black/35 border-t border-amber-200/70"
                  />
                </div>
              </button>
            );
          })}

          {/* Selected Lantern Wish Floating Caption */}
          {selectedLantern && (
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-sm rounded-xl bg-[#250d1a]/90 border border-white/20 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px] text-[#f6dce8]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {selectedLantern.id.startsWith('user-l-')
                    ? 'Your released lantern'
                    : 'Featured wish lantern'}
                </span>
              </div>
              <p className="mt-1 font-serif-display text-lg text-golden-light leading-snug">
                &ldquo;{selectedLantern.wish}&rdquo;
              </p>
            </div>
          )}
        </div>

        {/* Release Form */}
        <form
          onSubmit={handleRelease}
          className="mt-6 rounded-2xl border border-white/18 bg-[#381527]/85 p-5 sm:p-7 backdrop-blur-md"
        >
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-end">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="lantern-wish-input" className="text-xs font-medium text-white/90">
                  Write a Short Sky Wish
                </label>
                <span className="text-[11px] tabular-nums text-white/65">
                  {wishText.length}/{MAX_WISH}
                </span>
              </div>
              <input
                id="lantern-wish-input"
                type="text"
                maxLength={MAX_WISH}
                value={wishText}
                onChange={(e) => {
                  setWishText(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g., May your home glow with endless warmth and love..."
                className="w-full min-h-[44px] rounded-lg border border-white/25 bg-[#230c18]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-[#f6dce8]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-white/90 mb-1.5">
                Lantern Glow
              </span>
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#230c18]/85 border border-white/20">
                {(Object.keys(TONE_MAP) as LanternItem['tone'][]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setTone(k)}
                    aria-pressed={tone === k}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      tone === k ? 'bg-[#fff4f9] text-[#341524]' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {TONE_MAP[k].label.split(' ')[1]}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#f6dce8] text-[#341524] text-sm font-semibold hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>Release Lantern</span>
            </button>
          </div>

          {error && (
            <p role="alert" className="mt-2.5 text-xs text-rose-200">
              {error}
            </p>
          )}

          <p className="mt-4 flex items-start gap-2 text-[11px] text-white/70 leading-relaxed">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#f6dce8]" />
            <span>
              Lantern wishes float in your personal sky on this device only (stored in browser
              storage). They are not permanently published or visible to other visitors.
            </span>
          </p>
        </form>
      </div>
    </section>
  );
};
