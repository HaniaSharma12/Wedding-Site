import React, { useState } from 'react';
import { ArrowDown, RotateCcw, Sparkles } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { audioEngine } from '../../utils/audio';

interface Section02PortalProps {
  opened: boolean;
  onSetOpened: (opened: boolean) => void;
  onProceed: () => void;
}

export const Section02Portal: React.FC<Section02PortalProps> = ({
  opened,
  onSetOpened,
  onProceed,
}) => {
  const [bursting, setBursting] = useState(false);

  const handleOpen = () => {
    if (opened) {
      onProceed();
      return;
    }
    setBursting(true);
    onSetOpened(true);
    audioEngine.playPortalOpen();
    window.setTimeout(() => setBursting(false), 1400);
  };

  const handleReset = () => {
    onSetOpened(false);
    audioEngine.playPageTurn();
  };

  return (
    <section
      id="portal"
      aria-label="Fairytale Portal Experience"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* Ambient Lavender Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            'radial-gradient(circle, var(--color-lavender) 0%, var(--color-blush) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          number="02"
          kicker="Threshold of the Kingdom"
          scriptPhrase="Step Beyond the Clouds"
          title="The Fairytale Rose Portal"
          description="Tap the carved marble archway garlanded with fresh deep red velvet roses and soft cream hydrangeas to reveal the wedding date celebration within."
        />

        <div className="mx-auto max-w-md sm:max-w-lg flex flex-col items-center">
          {/* Interactive 3D Archway Frame */}
          <div className="relative w-full aspect-[3/4] perspective-1200">
            {/* Outer glowing ring when open */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-4 rounded-t-[260px] rounded-b-3xl transition-all duration-1000 blur-2xl ${
                opened ? 'opacity-90 scale-105' : 'opacity-25 scale-95'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(247,201,221,0.9), rgba(220,200,240,0.65), transparent 72%)',
              }}
            />

            {/* Real-Flower Stone Arch Photograph Surrounding the Portal */}
            <div className="relative h-full w-full overflow-hidden rounded-t-[260px] rounded-b-2xl border-2 border-[var(--color-rosegold)]/70 shadow-2xl bg-[var(--color-surface)]">
              <ResilientImage
                src={ASSETS.magicalPortal}
                alt="Carved stone portal archway garlanded with fresh deep red velvet roses and soft cream hydrangeas"
                className={`h-full w-full object-cover transition-transform duration-1000 ease-out ${
                  opened ? 'scale-110' : 'scale-100'
                }`}
                fallbackTitle="Rose & Hydrangea Portal"
              />

              {/* Inner 3D Arched Opening Viewport */}
              <div className="absolute inset-x-[17%] top-[23%] bottom-[8%] rounded-t-[200px] overflow-hidden border border-white/50 shadow-inner perspective-1200">
                {/* Illuminated Realm Revealed Behind Gates */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-all duration-1000 ${
                    opened ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                  style={{
                    background:
                      'radial-gradient(circle at 50% 38%, #fff4f9 0%, #f7c9dd 48%, #f0b2ce 82%, #8e244d 100%)',
                  }}
                >
                  <Sparkles className="w-7 h-7 text-[#8b1b2b] mb-3 animate-glow-soft" />
                  <p className="font-script text-3xl sm:text-4xl text-[#8b1b2b]">
                    Date Fixed With Joy
                  </p>
                  <p className="mt-2 font-serif-display text-2xl sm:text-3xl font-semibold text-golden-dark">
                    Ambreen &amp; Shehzad
                  </p>
                  <p className="mt-2 text-xs tracking-[0.18em] text-[#5c2c42]">
                    17 January 2027
                  </p>
                  <button
                    type="button"
                    onClick={onProceed}
                    className="mt-6 inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-[#5e1c3b] text-white text-xs font-medium hover:bg-[#78254c] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Step Inside</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Left Swinging Pearlescent Gate */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/2 origin-left transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] border-r border-[#c99b9b]/70"
                  style={{
                    transform: opened ? 'rotateY(-112deg)' : 'rotateY(0deg)',
                    background:
                      'linear-gradient(135deg, rgba(255,249,252,0.86) 0%, rgba(234,225,245,0.82) 100%)',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  <div className="h-full w-full p-3 flex flex-col justify-between">
                    <div className="flex-1 rounded-tl-[160px] border border-[#c99b9b]/55" />
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-[#c99b9b] shadow-sm" />
                  </div>
                </div>

                {/* Right Swinging Pearlescent Gate */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-1/2 origin-right transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] border-l border-[#c99b9b]/70"
                  style={{
                    transform: opened ? 'rotateY(112deg)' : 'rotateY(0deg)',
                    background:
                      'linear-gradient(225deg, rgba(255,249,252,0.86) 0%, rgba(246,220,232,0.82) 100%)',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  <div className="h-full w-full p-3 flex flex-col justify-between">
                    <div className="flex-1 rounded-tr-[160px] border border-[#c99b9b]/55" />
                    <div className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-[#c99b9b] shadow-sm" />
                  </div>
                </div>

                {/* Interactive Overlay Trigger When Closed */}
                {!opened && (
                  <button
                    type="button"
                    onClick={handleOpen}
                    aria-label="Open the magical fairytale portal"
                    className="group absolute inset-0 flex flex-col items-center justify-center p-4 text-center cursor-pointer"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-[#8e1e2e] border border-[#c99b9b] shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Sparkles className="w-7 h-7" />
                    </span>
                    <span className="mt-4 px-4 py-1.5 rounded-md bg-white/92 text-[#251d33] font-serif-display text-lg font-medium shadow-sm">
                      Open the Portal
                    </span>
                    <span className="mt-1 text-[11px] tracking-[0.14em] text-[#3c2d4f] bg-white/75 px-2.5 py-0.5 rounded">
                      Click to begin
                    </span>
                  </button>
                )}
              </div>

              {/* Radial Burst Sparkles on Open */}
              {bursting && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {Array.from({ length: 14 }, (_, i) => {
                    const angle = (i / 14) * Math.PI * 2;
                    const dist = 120 + (i % 3) * 45;
                    return (
                      <span
                        key={i}
                        className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-full transition-all duration-1000 ease-out"
                        style={{
                          backgroundColor: i % 2 === 0 ? '#fff9fc' : '#f6dce8',
                          boxShadow: '0 0 12px rgba(255,249,252,0.95)',
                          transform: `translate(${Math.cos(angle) * dist}px, ${
                            Math.sin(angle) * dist
                          }px) scale(0.2)`,
                          opacity: 0,
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Action Controls Below Portal */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleOpen}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>{opened ? 'Continue to the Couple' : 'Illuminate & Open Portal'}</span>
            </button>
            {opened && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Close Gate</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
