import React, { useEffect } from 'react';
import { X, Check, Sparkles, ArrowRight } from 'lucide-react';
import { HIDDEN_RELICS } from '../../config/sections';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';

interface RelicsModalProps {
  open: boolean;
  onClose: () => void;
  foundIds: string[];
  onNavigate: (sectionId: string) => void;
  onTriggerSurprise: () => void;
}

export const RelicsModal: React.FC<RelicsModalProps> = ({
  open,
  onClose,
  foundIds,
  onNavigate,
  onTriggerSurprise,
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

  const allFound = foundIds.length >= HIDDEN_RELICS.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hidden Keepsakes Discovery Game"
      className="fixed inset-0 z-[92] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl royal-card p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-script text-3xl text-[var(--color-rosegold-strong)] leading-none">
              Secret Treasure Hunt
            </p>
            <h2 className="font-serif-display text-3xl font-semibold text-golden mt-1">
              Hidden Royal Keepsakes
            </h2>
            <p className="text-sm text-[var(--color-ink-muted)] mt-1 tabular-nums">
              {foundIds.length} of {HIDDEN_RELICS.length} stars, butterflies, and hearts discovered.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close hidden keepsakes dialog"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-surface)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="hairline-rule my-5" />

        {allFound && (
          <div className="mb-6 rounded-xl p-5 bg-[var(--color-surface)] border border-[var(--color-rosegold)] text-center">
            <Sparkles className="w-6 h-6 mx-auto text-[var(--color-rose-velvet)] mb-2" />
            <p className="font-script text-3xl text-[var(--color-rosegold-strong)]">
              Royal Secret Unlocked
            </p>
            <p className="font-serif-display text-xl font-medium text-[var(--color-ink)] mt-1">
              Every Star Aligned for {COUPLE_NAMES}
            </p>
            <p className="text-sm text-[var(--color-ink-muted)] mt-2 leading-relaxed">
              You found every hidden blessing across the kingdom! On their fixed wedding date of{' '}
              {WEDDING_DATE_DISPLAY}, may their union shine with quiet grace, enduring devotion, and
              joy that never fades.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onTriggerSurprise();
              }}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-rose-velvet)] text-white text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Secret Fireworks</span>
            </button>
          </div>
        )}

        <ul className="space-y-3">
          {HIDDEN_RELICS.map((relic) => {
            const isFound = foundIds.includes(relic.id);
            return (
              <li
                key={relic.id}
                className={`flex items-center justify-between gap-4 rounded-xl p-3.5 border transition-colors ${
                  isFound
                    ? 'bg-[var(--color-surface)] border-[var(--color-rosegold)]/60'
                    : 'bg-[var(--color-bg)] border-[var(--color-border)]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isFound
                        ? 'bg-[var(--color-rose-velvet)] text-white'
                        : 'bg-[var(--color-surface)] text-[var(--color-ink-muted)]'
                    }`}
                  >
                    {isFound ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--color-ink)] truncate">
                      {relic.label}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)] truncate">
                      {isFound ? 'Collected and safeguarded' : relic.hint}
                    </p>
                  </div>
                </div>
                {!isFound && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(relic.sectionId);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)] hover:underline shrink-0 cursor-pointer min-h-[36px] px-2"
                  >
                    <span>Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
