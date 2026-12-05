import React from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { WEDDING_DATE_DISPLAY } from '../../config/themes';
import { useScrollY } from '../../hooks/useParallax';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ResilientImage } from '../shared/ResilientImage';

interface Section01WelcomeProps {
  isNight: boolean;
  onEnter: () => void;
}

export const Section01Welcome: React.FC<Section01WelcomeProps> = ({ isNight, onEnter }) => {
  const scrollY = useScrollY();
  const reduced = useReducedMotion();
  const bgOffset = reduced ? 0 : Math.min(scrollY * 0.28, 220);
  const contentOffset = reduced ? 0 : Math.min(scrollY * 0.14, 110);

  return (
    <section
      id="welcome"
      aria-label="Magical Kingdom Welcome"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Castle Layer with Day/Night Crossfade & 3D Parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${bgOffset}px, 0) scale(1.06)` }}
      >
        <ResilientImage
          src={ASSETS.heroCastle}
          alt="Fairytale castle perched above pastel lavender clouds framed by real deep red roses and soft cream hydrangeas"
          loading="eager"
          decoding="sync"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            isNight ? 'opacity-0' : 'opacity-100'
          }`}
          fallbackTitle="Fairytale Kingdom Castle"
        />
        <ResilientImage
          src={ASSETS.moonlitPalace}
          alt="Moonlit fairytale palace reflected in a tranquil lake with glowing wish lanterns and fresh red roses and cream hydrangeas"
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            isNight ? 'opacity-100' : 'opacity-0'
          }`}
          fallbackTitle="Moonlit Fairytale Palace"
        />
      </div>

      {/* Measured rose-plum contrast scrim ensuring crisp legibility in Day & Night */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: isNight
            ? 'radial-gradient(circle at 50% 42%, rgba(45,14,32,0.52) 0%, rgba(34,10,24,0.78) 100%)'
            : 'radial-gradient(circle at 50% 44%, rgba(58,18,40,0.44) 0%, rgba(46,14,32,0.58) 65%, rgba(43,14,30,0.74) 100%)',
        }}
      />

      {/* Soft Pink Bottom Horizon Blend into Page Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-40"
        style={{
          background: 'linear-gradient(to top, var(--color-bg) 0%, transparent 100%)',
        }}
      />

      {/* Dreamy Animated Cloud Veils */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-8 h-48 overflow-hidden opacity-45"
      >
        <div
          className="animate-cloud-slow absolute -left-16 bottom-0 h-40 w-[68%] rounded-full blur-3xl"
          style={{
            background: isNight
              ? 'radial-gradient(ellipse, rgba(214,120,168,0.28) 0%, transparent 72%)'
              : 'radial-gradient(ellipse, rgba(255,228,240,0.72) 0%, transparent 72%)',
          }}
        />
        <div
          className="animate-cloud-reverse absolute -right-12 bottom-4 h-44 w-[62%] rounded-full blur-3xl"
          style={{
            background: isNight
              ? 'radial-gradient(ellipse, rgba(246,184,212,0.24) 0%, transparent 72%)'
              : 'radial-gradient(ellipse, rgba(247,208,226,0.68) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Glowing Stars & Floating Butterflies */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '12%', top: '24%', size: 12, delay: '0s' },
          { left: '22%', top: '16%', size: 8, delay: '0.8s' },
          { left: '78%', top: '18%', size: 13, delay: '0.4s' },
          { left: '86%', top: '30%', size: 9, delay: '1.3s' },
          { left: '64%', top: '14%', size: 10, delay: '1.9s' },
          { left: '34%', top: '19%', size: 7, delay: '1.1s' },
        ].map((s, i) => (
          <svg
            key={i}
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
            fill="#FAF0DC"
            className="absolute animate-twinkle"
            style={{ left: s.left, top: s.top, animationDelay: s.delay }}
          >
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
          </svg>
        ))}

        {/* Two subtle butterflies floating near the floral edges */}
        <div className="hidden sm:block absolute left-[16%] top-[44%] animate-float-slow opacity-85">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="animate-wing">
            <path
              d="M12 10.5C10.4 6.2 5.8 3.6 3.2 6C0.8 8.2 2.2 12.2 6 13.1C3.3 14.1 2.8 17 4.9 18.4C7 19.7 10.3 17.7 12 14.3C13.7 17.7 17 19.7 19.1 18.4C21.2 17 20.7 14.1 18 13.1C21.8 12.2 23.2 8.2 20.8 6C18.2 3.6 13.6 6.2 12 10.5Z"
              fill="#F6DCE8"
              fillOpacity="0.92"
              stroke="#FAF0DC"
              strokeWidth="0.8"
            />
          </svg>
        </div>
        <div
          className="hidden sm:block absolute right-[15%] top-[38%] animate-float-slow opacity-80"
          style={{ animationDelay: '2.1s' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="animate-wing">
            <path
              d="M12 10.5C10.4 6.2 5.8 3.6 3.2 6C0.8 8.2 2.2 12.2 6 13.1C3.3 14.1 2.8 17 4.9 18.4C7 19.7 10.3 17.7 12 14.3C13.7 17.7 17 19.7 19.1 18.4C21.2 17 20.7 14.1 18 13.1C21.8 12.2 23.2 8.2 20.8 6C18.2 3.6 13.6 6.2 12 10.5Z"
              fill="#DCEBFA"
              fillOpacity="0.9"
              stroke="#FAF0DC"
              strokeWidth="0.8"
            />
          </svg>
        </div>
      </div>

      {/* Central Cinematic Typography */}
      <div
        className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 py-16 text-center text-[#faf0dc] will-change-transform"
        style={{ transform: `translate3d(0, ${contentOffset}px, 0)` }}
      >
        <p className="text-[11px] sm:text-xs tracking-[0.26em] text-[#eec0c8] mb-3">
          Wedding Date Fixed &middot; Congratulations Celebration
        </p>

        <p className="font-script text-[19px] sm:text-2xl md:text-3xl text-[#dfd3fc] drop-shadow-[0_2px_10px_rgba(20,8,18,0.5)] mb-2">
          A Fairytale Love Story &mdash; A Beautiful Beginning
        </p>

        <h1 className="font-serif-display text-[clamp(1.72rem,8.3vw,3.35rem)] sm:text-[clamp(3.35rem,7.8vw,5rem)] lg:text-8xl font-semibold tracking-tight leading-[1.05] whitespace-nowrap text-[#faf0dc] drop-shadow-[0_2px_12px_rgba(24,8,16,0.45)]">
          <span>Ambreen</span>
          <span className="mx-3 sm:mx-5 md:mx-6 font-script font-normal text-[#eec0c8] drop-shadow-[0_2px_10px_rgba(238,192,200,0.45)]">
            &amp;
          </span>
          <span>Shehzad</span>
        </h1>

        <div className="my-6 flex items-center justify-center gap-4" aria-hidden="true">
          <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#eec0c8]/80" />
          <Sparkles className="w-4 h-4 text-[#eec0c8] drop-shadow-[0_0_8px_rgba(238,192,200,0.5)]" />
          <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#eec0c8]/80" />
        </div>

        <p className="font-serif-display text-xl sm:text-2xl md:text-3xl tracking-[0.14em] text-[#f5e1d2] drop-shadow-sm">
          {WEDDING_DATE_DISPLAY}
        </p>

        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#f6ebd8]/92">
          Heartfelt congratulations to Ambreen &amp; Shehzad as their wedding date is joyfully fixed
          for 17 January 2027 — celebrated with fresh deep red velvet roses and soft cream
          hydrangeas.
        </p>

        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={onEnter}
            className="group inline-flex items-center gap-2.5 min-h-[48px] px-8 py-3.5 rounded-lg bg-[#faf0dc] text-[#341524] text-sm font-semibold tracking-wide shadow-[0_14px_38px_-10px_rgba(16,10,28,0.55)] hover:bg-[#f3dfc1] transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <span>Enter the Fairytale</span>
            <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
