import React, { useEffect, useState } from 'react';
import { COUPLE_NAMES } from '../../config/themes';

interface TopBarProps {
  onOpenMenu: () => void;
  onOpenMap: () => void;
  onNavigate: (sectionId: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenMenu,
  onOpenMap,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        scrolled
          ? 'royal-glass border-b border-[var(--color-border)] shadow-xs'
          : 'bg-gradient-to-b from-[#1a1328]/55 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#welcome"
          onClick={(e) => handleLink(e, 'welcome')}
          className={`font-serif-display text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-all ${
            scrolled ? 'text-golden' : 'text-golden-light'
          }`}
        >
          {COUPLE_NAMES}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-7 text-sm font-medium ${
            scrolled ? 'text-[var(--color-ink-muted)]' : 'text-[#faf0dc]/92'
          }`}
        >
          <a
            href="#story"
            onClick={(e) => handleLink(e, 'story')}
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-opacity hover:opacity-100"
          >
            Story
          </a>
          <a
            href="#invitation"
            onClick={(e) => handleLink(e, 'invitation')}
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-opacity hover:opacity-100"
          >
            Date Card
          </a>
          <a
            href="#garden"
            onClick={(e) => handleLink(e, 'garden')}
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-opacity hover:opacity-100"
          >
            Garden
          </a>
          <a
            href="#lanterns"
            onClick={(e) => handleLink(e, 'lanterns')}
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-opacity hover:opacity-100"
          >
            Lanterns
          </a>
          <button
            type="button"
            onClick={onOpenMap}
            className="whitespace-nowrap shrink-0 hover:underline underline-offset-4 transition-opacity hover:opacity-100 cursor-pointer"
          >
            Map
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation and realm controls"
            className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              scrolled
                ? 'bg-[var(--color-accent)] text-white hover:opacity-90'
                : 'bg-[#faf0dc]/95 text-[#251d33] hover:bg-[#faf0dc]'
            }`}
          >
            Explore
          </button>
        </div>
      </div>
    </header>
  );
};
