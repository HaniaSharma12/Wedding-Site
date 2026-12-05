import React from 'react';
import { RotateCcw, Map as MapIcon, Sparkles } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';
import { ResilientImage } from '../shared/ResilientImage';

interface Section20ClosingProps {
  onReplay: () => void;
  onOpenMap: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Section20Closing: React.FC<Section20ClosingProps> = ({
  onReplay,
  onOpenMap,
  onNavigate,
}) => {
  return (
    <footer
      id="closing"
      aria-label="Magical Goodbye and Closing"
      className="relative min-h-[82vh] flex flex-col justify-between overflow-hidden bg-[#2b101e] text-white"
    >
      {/* Moonlit Palace & Real Roses Background */}
      <div className="absolute inset-0">
        <ResilientImage
          src={ASSETS.moonlitPalace}
          alt="Moonlit fairytale palace and glowing wish lanterns framed by fresh deep red roses and soft cream hydrangeas"
          className="h-full w-full object-cover opacity-50"
          fallbackTitle="Every Beautiful Story Deserves a Magical Beginning"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2b101e]/92 via-[#3b162a]/60 to-[#210b17]/96"
        />
      </div>

      {/* Gentle Fading Stars & Glowing Mist */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          [12, 18], [28, 12], [44, 24], [62, 15], [78, 22], [88, 38],
          [18, 62], [36, 70], [72, 66], [84, 74],
        ].map(([x, y], i) => (
          <svg
            key={i}
            width={7 + (i % 4) * 2.5}
            height={7 + (i % 4) * 2.5}
            viewBox="0 0 24 24"
            fill="#fff5e4"
            className="absolute animate-twinkle"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              animationDelay: `${i * 0.45}s`,
              animationDuration: `${3.5 + (i % 3)}s`,
            }}
          >
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
          </svg>
        ))}

        {/* Soft luminous central blush glow */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full blur-3xl opacity-30 animate-glow-soft"
          style={{
            background: 'radial-gradient(circle, #f6dce8 0%, #f4cfe1 48%, transparent 72%)',
          }}
        />
      </div>

      {/* Main Closing Message */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
        <p className="text-xs tracking-[0.22em] text-white/75 mb-4">
          18. &middot; The Closing Chapter
        </p>

        <p className="font-script text-4xl sm:text-5xl text-[#f6dce8] mb-3">
          Wedding Date Fixed &middot; And So It Begins
        </p>

        <h2 className="mx-auto max-w-3xl font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.12] text-golden-light">
          Every Beautiful Story Deserves a Magical Beginning
        </h2>

        <div className="my-7 flex items-center justify-center gap-4" aria-hidden="true">
          <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#f6dce8]/80" />
          <Sparkles className="w-4 h-4 text-[#f6dce8]" />
          <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#f6dce8]/80" />
        </div>

        <p className="font-serif-display text-3xl sm:text-4xl font-semibold text-golden-light">
          {COUPLE_NAMES}
        </p>
        <p className="mt-2 text-sm sm:text-base tracking-[0.2em] text-white/90">
          {WEDDING_DATE_DISPLAY}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-lg bg-[#fff4f9] text-[#341524] text-sm font-semibold hover:bg-[#f6dce8] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay the Fairytale</span>
          </button>
          <button
            type="button"
            onClick={onOpenMap}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-lg border border-white/30 bg-white/10 text-white text-sm font-medium hover:bg-white/18 transition-colors cursor-pointer whitespace-nowrap"
          >
            <MapIcon className="w-4 h-4" />
            <span>Open Kingdom Map</span>
          </button>
        </div>
      </div>

      {/* Quiet, Clean Bottom Bar */}
      <div className="relative z-10 border-t border-white/15 px-6 py-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>
            Celebrating the Fixed Wedding Date of {COUPLE_NAMES} &middot; {WEDDING_DATE_DISPLAY}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('countdown')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Countdown
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dua')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Islamic Dua
            </button>
            <button
              type="button"
              onClick={() => onNavigate('lanterns')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Wish Lanterns
            </button>
            <button
              type="button"
              onClick={() => onNavigate('greeting-card')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Greeting Card
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
