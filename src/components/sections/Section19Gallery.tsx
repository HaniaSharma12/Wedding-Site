import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { HiddenRelicSpot } from '../shared/HiddenRelicSpot';
import { audioEngine } from '../../utils/audio';

interface Section19GalleryProps {
  relicFound: boolean;
  onDiscoverRelic: (id: string) => void;
}

type GalleryCategory = 'all' | 'castles' | 'botanicals' | 'night';

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  span: string;
  type: 'image' | 'plate';
  image?: string;
  alt?: string;
  plateScript?: string;
  plateQuote?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Castle Above the Lavender Clouds',
    caption: 'Dreamy pastel cliffs framed by dewy deep red roses and soft cream hydrangeas.',
    category: 'castles',
    span: 'md:col-span-2 md:row-span-2 min-h-[300px]',
    type: 'image',
    image: ASSETS.heroCastle,
    alt: 'Fairytale castle above misty lavender and sky-blue clouds framed by real red roses and cream hydrangeas',
  },
  {
    id: 'g2',
    title: 'Velvet Roses & Hydrangea Silk',
    caption: 'Fresh-cut botanical centerpiece resting on pearl white silk.',
    category: 'botanicals',
    span: 'md:col-span-1 min-h-[210px]',
    type: 'image',
    image: ASSETS.floralBouquet,
    alt: 'Studio photograph of real deep red garden roses and soft cream hydrangeas tied with blush silk ribbon',
  },
  {
    id: 'g3',
    title: 'Carved Stone Rose Portal',
    caption: 'Ornate marble courtyard arch garlanded with fresh blooms and eucalyptus.',
    category: 'castles',
    span: 'md:col-span-1 md:row-span-2 min-h-[280px]',
    type: 'image',
    image: ASSETS.magicalPortal,
    alt: 'Pearl white carved stone archway portal adorned with deep red roses and cream hydrangeas',
  },
  {
    id: 'g4',
    title: 'Royal Monogram Plate',
    caption: 'Botanical emblem honoring 17 January 2027.',
    category: 'botanicals',
    span: 'md:col-span-1 min-h-[200px]',
    type: 'plate',
    plateScript: 'A Beautiful Beginning',
    plateQuote: `${COUPLE_NAMES} · ${WEDDING_DATE_DISPLAY}`,
  },
  {
    id: 'g5',
    title: 'The Enchanted Courtyard Walk',
    caption: 'Living butterflies gliding beside red roses and luminous cream hydrangea hedges.',
    category: 'botanicals',
    span: 'md:col-span-2 min-h-[250px]',
    type: 'image',
    image: ASSETS.enchantedGarden,
    alt: 'Enchanted palace garden pathway lined with overflowing real deep red roses and soft cream hydrangeas',
  },
  {
    id: 'g6',
    title: 'Conservatory Buttercream Table',
    caption: 'Sunlit glasshouse still life with real garden roses, crystal, and candlelight.',
    category: 'botanicals',
    span: 'md:col-span-2 min-h-[250px]',
    type: 'image',
    image: ASSETS.royalFloralCake,
    alt: 'Pearl buttercream wedding cake dressed with real deep red velvet roses and soft cream hydrangeas in a sunlit conservatory',
  },
  {
    id: 'g7',
    title: 'Moonlit Lake of Wish Lanterns',
    caption: 'Warm glowing silk lanterns rising beside the mirrored palace under twilight stars.',
    category: 'night',
    span: 'md:col-span-3 min-h-[260px]',
    type: 'image',
    image: ASSETS.moonlitPalace,
    alt: 'Moonlit fairytale palace reflected in a tranquil lake with ascending wish lanterns and fresh red roses',
  },
  {
    id: 'g8',
    title: 'Starlight Nocturne Verse',
    caption: 'A poetic reflection for the winter evening sky.',
    category: 'night',
    span: 'md:col-span-1 min-h-[260px]',
    type: 'plate',
    plateScript: 'Under Winter Stars',
    plateQuote: 'Every gentle prayer rises like warm silk light across the night.',
  },
];

export const Section19Gallery: React.FC<Section19GalleryProps> = ({
  relicFound,
  onDiscoverRelic,
}) => {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const imageItems = visibleItems.filter((i) => i.type === 'image');

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % imageItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((idx) =>
          idx === null ? null : (idx - 1 + imageItems.length) % imageItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, imageItems.length]);

  const openLightbox = (item: GalleryItem) => {
    const pos = imageItems.findIndex((i) => i.id === item.id);
    if (pos !== -1) {
      setLightboxIdx(pos);
      audioEngine.playChime();
    }
  };

  const activeLightbox = lightboxIdx !== null ? imageItems[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      aria-label="Fairytale Memories Gallery"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
    >
      {/* Hidden Relic #6 */}
      <div className="absolute right-6 top-14 sm:right-14 sm:top-16 z-20">
        <HiddenRelicSpot
          relicId="relic-gallery-butterfly"
          found={relicFound}
          onDiscover={onDiscoverRelic}
        />
      </div>

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="17"
          kicker="Photo-Free Visual Monograph"
          scriptPhrase="Scenes From the Kingdom"
          title="Fairytale Memories Gallery"
          description="A curated collection of castles, starry rose skies, and real deep red roses & soft cream hydrangeas — without couple photographs."
        />

        {/* Interactive Filter Bar */}
        <div className="mb-8 flex justify-center">
          <div
            role="group"
            aria-label="Filter gallery artworks"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)]"
          >
            {(
              [
                ['all', 'All Scenes'],
                ['castles', 'Castles'],
                ['botanicals', 'Real Flowers'],
                ['night', 'Night Sky'],
              ] as [GalleryCategory, string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setFilter(val);
                  setLightboxIdx(null);
                  audioEngine.playPageTurn();
                }}
                aria-pressed={filter === val}
                className={`min-h-[38px] px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filter === val
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-fr">
          {visibleItems.map((item) => {
            if (item.type === 'plate') {
              const isNightPlate = item.category === 'night';
              return (
                <article
                  key={item.id}
                  className={`${
                    filter === 'all' ? item.span : 'md:col-span-2 min-h-[240px]'
                  } rounded-2xl p-7 flex flex-col items-center justify-center text-center border border-[var(--color-rosegold)]/50 ${
                    isNightPlate
                      ? 'bg-gradient-to-br from-[#2b101e] via-[#3d172b] to-[#250d1a] text-white'
                      : 'bg-gradient-to-br from-[var(--color-lilac)] via-[var(--color-surface-elevated)] to-[var(--color-blush)] text-[var(--color-ink)]'
                  }`}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className={`mb-3 ${
                      isNightPlate ? 'text-[#f6dce8]' : 'text-[var(--color-rose-velvet)]'
                    }`}
                  >
                    <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
                  </svg>
                  <p
                    className={`font-script text-3xl leading-none ${
                      isNightPlate ? 'text-[#f6dce8]' : 'text-[var(--color-rosegold-strong)]'
                    }`}
                  >
                    {item.plateScript}
                  </p>
                  <p
                    className={`mt-3 font-serif-display text-lg italic leading-relaxed ${
                      isNightPlate ? 'text-white/90' : 'text-[var(--color-ink)]'
                    }`}
                  >
                    {item.plateQuote}
                  </p>
                </article>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(item)}
                aria-label={`View ${item.title} fullscreen`}
                className={`group relative overflow-hidden rounded-2xl border border-[var(--color-border)] text-left cursor-pointer ${
                  filter === 'all' ? item.span : 'md:col-span-2 min-h-[280px]'
                }`}
              >
                <ResilientImage
                  src={item.image || ''}
                  alt={item.alt || item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  fallbackTitle={item.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#260e1b]/86 via-[#260e1b]/22 to-transparent opacity-85 transition-opacity group-hover:opacity-95"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#341524] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="w-4 h-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold leading-tight text-golden-light">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/85 line-clamp-2">{item.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-8 bg-black/88 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close gallery lightbox"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {imageItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + imageItems.length) % imageItems.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % imageItems.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <figure
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center"
          >
            <div className="max-h-[75vh] w-full overflow-hidden rounded-xl border border-white/15 bg-[#210b17]">
              <ResilientImage
                src={activeLightbox.image || ''}
                alt={activeLightbox.alt || activeLightbox.title}
                className="max-h-[75vh] w-full object-contain mx-auto"
                fallbackTitle={activeLightbox.title}
              />
            </div>
            <figcaption className="mt-4 text-center text-white px-4">
              <p className="font-serif-display text-2xl font-semibold text-golden-light">
                {activeLightbox.title}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/75">
                {activeLightbox.caption} &middot;{' '}
                <span className="tabular-nums">
                  {lightboxIdx + 1} / {imageItems.length}
                </span>
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
};
