import React from 'react';

interface SectionHeadingProps {
  number: string;
  kicker?: string;
  title: string;
  scriptPhrase?: string;
  description?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  kicker,
  title,
  scriptPhrase,
  description,
  align = 'center',
  light = false,
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'
      }`}
    >
      <div
        className={`flex items-center gap-2 text-xs tracking-[0.14em] mb-3 ${
          isCenter ? 'justify-center' : 'justify-start'
        } ${light ? 'text-white/80' : 'text-[var(--color-ink-muted)]'}`}
      >
        <span className="tabular-nums font-medium">{number}.</span>
        {kicker && (
          <>
            <span aria-hidden="true">·</span>
            <span>{kicker}</span>
          </>
        )}
      </div>

      {scriptPhrase && (
        <p
          className={`font-script text-3xl sm:text-4xl leading-none mb-2 ${
            light ? 'text-[#f6dce8]' : 'text-[var(--color-accent)]'
          }`}
        >
          {scriptPhrase}
        </p>
      )}

      <h2
        className={`font-serif-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.12] ${
          light ? 'text-golden-light' : 'text-golden'
        }`}
      >
        {title}
      </h2>

      <div
        className={`mt-5 flex items-center gap-3 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
        aria-hidden="true"
      >
        <span
          className={`h-px w-12 ${
            light
              ? 'bg-gradient-to-r from-transparent to-white/60'
              : 'bg-gradient-to-r from-transparent to-[var(--color-rosegold)]'
          }`}
        />
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className={light ? 'text-[#f6dce8]' : 'text-[var(--color-rosegold-strong)]'}
        >
          <path
            d="M7 1L8.5 5.5L13 7L8.5 8.5L7 13L5.5 8.5L1 7L5.5 5.5L7 1Z"
            fill="currentColor"
          />
        </svg>
        <span
          className={`h-px w-12 ${
            light
              ? 'bg-gradient-to-l from-transparent to-white/60'
              : 'bg-gradient-to-l from-transparent to-[var(--color-rosegold)]'
          }`}
        />
      </div>

      {description && (
        <p
          className={`mt-5 text-[15px] sm:text-base leading-relaxed ${
            light ? 'text-white/85' : 'text-[var(--color-ink-muted)]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
