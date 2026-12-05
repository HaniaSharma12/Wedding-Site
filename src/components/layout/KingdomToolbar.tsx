import React from 'react';
import {
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Map as MapIcon,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { KingdomTheme, THEME_OPTIONS } from '../../config/themes';
import { HIDDEN_RELICS } from '../../config/sections';

interface KingdomToolbarProps {
  theme: KingdomTheme;
  onChangeTheme: (theme: KingdomTheme) => void;
  isNight: boolean;
  onToggleNight: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenMap: () => void;
  onOpenRelics: () => void;
  onReplay: () => void;
  foundRelicsCount: number;
  statusNote: string | null;
}

export const KingdomToolbar: React.FC<KingdomToolbarProps> = ({
  theme,
  onChangeTheme,
  isNight,
  onToggleNight,
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
  onOpenMap,
  onOpenRelics,
  onReplay,
  foundRelicsCount,
  statusNote,
}) => {
  return (
    <div
      aria-label="Kingdom experience controls"
      className="relative z-20 border-y border-[var(--color-border)] bg-[var(--color-surface)]/90"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Color Theme Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--color-ink-muted)] mr-1 whitespace-nowrap">
              Palette
            </span>
            <div
              role="group"
              aria-label="Select color theme"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]"
            >
              {THEME_OPTIONS.map((opt) => {
                const active = opt.id === theme;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeTheme(opt.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--color-accent)] text-white'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface)]'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: opt.swatches[0] }}
                      aria-hidden="true"
                    />
                    <span>{opt.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Utility Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleNight}
              aria-label={isNight ? 'Switch to daytime kingdom' : 'Switch to moonlit night kingdom'}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isNight ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isNight ? 'Day World' : 'Night World'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Pause wedding music' : 'Play wedding music'}
              aria-pressed={soundEnabled}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                soundEnabled
                  ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white'
                  : 'bg-[var(--color-bg)] border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)]'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{soundEnabled ? 'Music On' : 'Music Off'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenMap}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Kingdom Map</span>
            </button>

            <button
              type="button"
              onClick={onOpenRelics}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--color-rose-velvet)]" />
              <span className="tabular-nums">
                Keepsakes {foundRelicsCount}/{HIDDEN_RELICS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors shrink-0 cursor-pointer"
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onReplay}
              aria-label="Replay opening experience"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {statusNote && (
          <p
            role="status"
            aria-live="polite"
            className="mt-2.5 text-xs text-[var(--color-accent)]"
          >
            {statusNote}
          </p>
        )}
      </div>
    </div>
  );
};
