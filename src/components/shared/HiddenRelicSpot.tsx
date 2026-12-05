import React from 'react';
import { HIDDEN_RELICS } from '../../config/sections';

interface HiddenRelicSpotProps {
  relicId: string;
  found: boolean;
  onDiscover: (relicId: string) => void;
  className?: string;
}

export const HiddenRelicSpot: React.FC<HiddenRelicSpotProps> = ({
  relicId,
  found,
  onDiscover,
  className = '',
}) => {
  const relic = HIDDEN_RELICS.find((r) => r.id === relicId);
  if (!relic) return null;

  return (
    <button
      type="button"
      onClick={() => onDiscover(relicId)}
      disabled={found}
      title={found ? `Discovered: ${relic.label}` : 'A faint shimmer catches your eye — click to collect'}
      aria-label={
        found
          ? `${relic.label} already discovered`
          : `Discover hidden keepsake: ${relic.label}`
      }
      className={`group inline-flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 ${
        found
          ? 'opacity-40 cursor-default scale-90'
          : 'opacity-75 hover:opacity-100 hover:scale-125 cursor-pointer animate-float-slow'
      } ${className}`}
    >
      <span
        className={`relative flex items-center justify-center w-8 h-8 rounded-full transition-colors ${
          found
            ? 'bg-[var(--color-rosegold)]/20 text-[var(--color-rosegold-strong)]'
            : 'bg-[var(--color-surface-elevated)]/85 text-[var(--color-rose-velvet)] shadow-[0_0_18px_rgba(201,155,155,0.75)] ring-1 ring-[var(--color-rosegold)]/60'
        }`}
      >
        {relic.kind === 'star' && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
          </svg>
        )}
        {relic.kind === 'heart' && (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        )}
        {relic.kind === 'butterfly' && (
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className={found ? '' : 'animate-wing'}
          >
            <path d="M12 10.5C10.5 6.5 6.2 4 3.5 6.2C1.2 8.1 2.2 12 6 13C3.5 14 2.8 16.8 4.8 18.2C6.8 19.6 10.2 17.8 12 14.5C13.8 17.8 17.2 19.6 19.2 18.2C21.2 16.8 20.5 14 18 13C21.8 12 22.8 8.1 20.5 6.2C17.8 4 13.5 6.5 12 10.5Z" />
          </svg>
        )}
      </span>
    </button>
  );
};
