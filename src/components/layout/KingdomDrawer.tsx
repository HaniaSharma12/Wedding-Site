import React, { useEffect } from 'react';
import {
  X,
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
import { KINGDOM_SECTIONS, HIDDEN_RELICS } from '../../config/sections';
import { COUPLE_NAMES, KingdomTheme, THEME_OPTIONS, WEDDING_DATE_DISPLAY } from '../../config/themes';

interface KingdomDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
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
}

const GROUPS = [
  'Arrival',
  'Story & Keepsake',
  'Garden & Blessings',
  'Celebrations',
  'Memories',
] as const;

export const KingdomDrawer: React.FC<KingdomDrawerProps> = ({
  open,
  onClose,
  onNavigate,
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
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kingdom navigation and controls"
      className="fixed inset-0 z-[90] flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-[var(--color-bg)] text-[var(--color-ink)] border-l border-[var(--color-border)] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">
          <div>
            <p className="font-serif-display text-2xl font-semibold leading-tight text-golden">
              {COUPLE_NAMES}
            </p>
            <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
              Wedding Date Fixed &middot; {WEDDING_DATE_DISPLAY}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
          {/* Quick Controls */}
          <div>
            <p className="text-xs font-medium text-[var(--color-ink-muted)] mb-3">
              Atmosphere &amp; Tools
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onToggleNight}
                className="flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              >
                {isNight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span>{isNight ? 'Day World' : 'Night World'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                className={`flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  soundEnabled
                    ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white'
                    : 'bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-accent)]'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span>{soundEnabled ? 'Music On' : 'Music Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMap();
                }}
                className="flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              >
                <MapIcon className="w-4 h-4" />
                <span>Kingdom Map</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRelics();
                }}
                className="flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[var(--color-rose-velvet)]" />
                <span className="tabular-nums">
                  Keepsakes {foundRelicsCount}/{HIDDEN_RELICS.length}
                </span>
              </button>

              <button
                type="button"
                onClick={onToggleFullscreen}
                className="flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReplay();
                }}
                className="flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay Opening</span>
              </button>
            </div>
          </div>

          {/* Themes */}
          <div>
            <p className="text-xs font-medium text-[var(--color-ink-muted)] mb-3">
              Color Themes
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {THEME_OPTIONS.map((opt) => {
                const active = opt.id === theme;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeTheme(opt.id)}
                    aria-pressed={active}
                    className={`flex flex-col items-start min-h-[54px] px-3.5 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--color-accent)] bg-[var(--color-surface)] ring-1 ring-[var(--color-accent)]'
                        : 'border-[var(--color-border)] hover:bg-[var(--color-surface)]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      {opt.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-2.5 w-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium">{opt.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hairline-rule" />

          {/* All 18 Sections */}
          <nav aria-label="All fairytale sections" className="space-y-5">
            {GROUPS.map((group) => {
              const items = KINGDOM_SECTIONS.filter((s) => s.group === group);
              return (
                <div key={group}>
                  <h3 className="font-serif-display text-lg font-semibold text-golden mb-2">
                    {group}
                  </h3>
                  <ul className="space-y-1">
                    {items.map((sec) => (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigate(sec.id);
                          }}
                          className="flex w-full items-center gap-3 min-h-[42px] px-3 py-2 rounded-lg text-left text-sm text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
                        >
                          <span className="text-xs tabular-nums text-[var(--color-ink-muted)] w-6 shrink-0">
                            {sec.number}.
                          </span>
                          <span className="truncate">{sec.title}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </div>
      </aside>
    </div>
  );
};
