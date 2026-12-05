import React, { useCallback, useEffect, useState } from 'react';
import { KingdomTheme } from './config/themes';
import { HIDDEN_RELICS } from './config/sections';
import { audioEngine } from './utils/audio';

import { LoadingCurtain } from './components/effects/LoadingCurtain';
import { FloatingParticles } from './components/effects/FloatingParticles';
import { ButterflyCursor } from './components/effects/ButterflyCursor';
import { CelebrationOverlay } from './components/effects/CelebrationOverlay';

import { TopBar } from './components/layout/TopBar';
import { KingdomToolbar } from './components/layout/KingdomToolbar';
import { KingdomDrawer } from './components/layout/KingdomDrawer';
import { MagicalMapModal } from './components/interactive/MagicalMapModal';
import { RelicsModal } from './components/interactive/RelicsModal';

import { Section01Welcome } from './components/sections/Section01Welcome';
import { Section02Portal } from './components/sections/Section02Portal';
import { Section03Couple } from './components/sections/Section03Couple';
import { Section04Countdown } from './components/sections/Section04Countdown';
import { Section05NewChapter } from './components/sections/Section05NewChapter';
import { Section06Storybook } from './components/sections/Section06Storybook';
import { Section07Invitation } from './components/sections/Section07Invitation';
import { Section08Garden } from './components/sections/Section08Garden';
import { Section09HeartWishes } from './components/sections/Section09HeartWishes';
import { Section10IslamicDua } from './components/sections/Section10IslamicDua';
import { Section12GiftBox } from './components/sections/Section12GiftBox';
import { Section13WeddingCake } from './components/sections/Section13WeddingCake';
import { Section14FlowerWishes } from './components/sections/Section14FlowerWishes';
import { Section15WishLanterns } from './components/sections/Section15WishLanterns';
import { Section17Celebration } from './components/sections/Section17Celebration';
import { Section18GreetingCard } from './components/sections/Section18GreetingCard';
import { Section19Gallery } from './components/sections/Section19Gallery';
import { Section20Closing } from './components/sections/Section20Closing';

const RELICS_STORAGE_KEY = 'ambreen_shehzad_relics_v1';

export function App() {
  const [loadingVisible, setLoadingVisible] = useState(true);
  const [theme, setTheme] = useState<KingdomTheme>('pink');
  const [isNight, setIsNight] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  // Global modal / drawer states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [relicsOpen, setRelicsOpen] = useState(false);

  // Replay-resettable interactive states
  const [portalOpened, setPortalOpened] = useState(false);
  const [announcementBookOpen, setAnnouncementBookOpen] = useState(false);
  const [giftBoxOpened, setGiftBoxOpened] = useState(false);

  // Celebration overlay state
  const [burstKey, setBurstKey] = useState(0);
  const [showCelebrationBanner, setShowCelebrationBanner] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState<string | undefined>(undefined);

  // Hidden objects mini-game
  const [foundRelics, setFoundRelics] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(RELICS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          return parsed.filter((id): id is string => typeof id === 'string');
        }
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [relicToast, setRelicToast] = useState<string | null>(null);

  // Sync theme & Day/Night attributes on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (isNight) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme, isNight]);

  // Listen to fullscreen state changes
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Cleanup audio engine on unmount
  useEffect(() => {
    return () => audioEngine.destroy();
  }, []);

  const flashNote = useCallback((msg: string) => {
    setStatusNote(msg);
    window.setTimeout(() => {
      setStatusNote((cur) => (cur === msg ? null : cur));
    }, 3200);
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleChangeTheme = useCallback(
    (next: KingdomTheme) => {
      setTheme(next);
      audioEngine.playChime();
    },
    []
  );

  const handleToggleNight = useCallback(() => {
    setIsNight((prev) => !prev);
    audioEngine.playChime();
  }, []);

  const handleToggleSound = useCallback(() => {
    if (!audioEngine.isAvailable()) {
      flashNote('Audio playback is unavailable in this browser.');
      return;
    }
    const next = audioEngine.setEnabled(!soundEnabled);
    setSoundEnabled(next);
    setUserMuted(!next);
    flashNote(next ? 'Now playing: Drums in the Courtyard.' : 'Music paused.');
  }, [soundEnabled, flashNote]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (!document.documentElement.requestFullscreen) {
          flashNote('Fullscreen mode is not supported in this view.');
          return;
        }
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      flashNote('Fullscreen was restricted by the browser preview frame.');
    }
  }, [flashNote]);

  const triggerFireworks = useCallback((withBanner: boolean, message?: string) => {
    setCelebrationMessage(message);
    setShowCelebrationBanner(withBanner);
    setBurstKey((k) => k + 1);
  }, []);

  const handleDiscoverRelic = useCallback(
    (relicId: string) => {
      setFoundRelics((prev) => {
        if (prev.includes(relicId)) return prev;
        const next = [...prev, relicId];
        try {
          window.localStorage.setItem(RELICS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        const relic = HIDDEN_RELICS.find((r) => r.id === relicId);
        if (next.length === HIDDEN_RELICS.length) {
          audioEngine.playCelebration();
          setRelicToast(
            `All ${HIDDEN_RELICS.length} hidden keepsakes discovered! Royal surprise unlocked.`
          );
          triggerFireworks(
            true,
            'You uncovered all six hidden stars, butterflies, and hearts across the kingdom! Wishing Ambreen & Shehzad every blessing on 17 January 2027.'
          );
        } else {
          audioEngine.playSparkle();
          setRelicToast(
            `Found "${relic?.label ?? 'Keepsake'}" (${next.length}/${HIDDEN_RELICS.length})`
          );
        }
        window.setTimeout(() => setRelicToast(null), 3800);
        return next;
      });
    },
    [triggerFireworks]
  );

  const handleReplay = useCallback(() => {
    setPortalOpened(false);
    setAnnouncementBookOpen(false);
    setGiftBoxOpened(false);
    setShowCelebrationBanner(false);
    setDrawerOpen(false);
    setMapOpen(false);
    setRelicsOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setLoadingVisible(true);
  }, []);

  const handleLoadingDone = useCallback(() => {
    setLoadingVisible(false);
  }, []);

  const handleZeroCountdown = useCallback(() => {
    audioEngine.playCelebration();
    triggerFireworks(
      false,
      'Happy Wedding Day to Ambreen & Shehzad — 17 January 2027!'
    );
  }, [triggerFireworks]);

  const handleGrandCelebration = useCallback(() => {
    triggerFireworks(
      true,
      'Congratulations on the fixed wedding date! Raising golden fireworks, deep red velvet rose petals, and soft cream hydrangea blossoms for Ambreen & Shehzad — 17 January 2027!'
    );
  }, [triggerFireworks]);

  const handleMiniCelebration = useCallback(
    (msg?: string) => {
      triggerFireworks(false, msg);
    },
    [triggerFireworks]
  );

  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)]">
      {/* K. Loading Curtain */}
      <LoadingCurtain visible={loadingVisible} onComplete={handleLoadingDone} />

      {/* A & B. Atmospheric Particles & Desktop Butterfly Cursor */}
      <FloatingParticles isNight={isNight} />
      <ButterflyCursor />

      {/* H. Global Fireworks & Flower Shower Overlay */}
      <CelebrationOverlay
        burstKey={burstKey}
        showBanner={showCelebrationBanner}
        bannerMessage={celebrationMessage}
        onDismissBanner={() => setShowCelebrationBanner(false)}
      />

      {/* Hidden Keepsake Discovery Toast */}
      {relicToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[88] max-w-md px-5 py-3 rounded-xl royal-card border border-[var(--color-rosegold)] text-xs sm:text-sm font-medium text-[var(--color-ink)] shadow-xl text-center"
        >
          {relicToast}
        </div>
      )}

      {/* Clean 3-Zone Top Bar */}
      <TopBar
        onOpenMenu={() => setDrawerOpen(true)}
        onOpenMap={() => setMapOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Slide-Over Mobile & Desktop Navigation Drawer */}
      <KingdomDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={handleNavigate}
        theme={theme}
        onChangeTheme={handleChangeTheme}
        isNight={isNight}
        onToggleNight={handleToggleNight}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenMap={() => setMapOpen(true)}
        onOpenRelics={() => setRelicsOpen(true)}
        onReplay={handleReplay}
        foundRelicsCount={foundRelics.length}
      />

      {/* L. Interactive Magical Map Modal */}
      <MagicalMapModal
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* E. Hidden Objects Mini-Game Modal */}
      <RelicsModal
        open={relicsOpen}
        onClose={() => setRelicsOpen(false)}
        foundIds={foundRelics}
        onNavigate={handleNavigate}
        onTriggerSurprise={handleGrandCelebration}
      />

      <main className="relative z-10">
        {/* SECTION 01 — MAGICAL KINGDOM WELCOME */}
        <Section01Welcome
          isNight={isNight}
          onEnter={() => {
            if (!soundEnabled && !userMuted && audioEngine.isAvailable()) {
              const started = audioEngine.setEnabled(true);
              setSoundEnabled(started);
            }
            handleNavigate('portal');
          }}
        />

        {/* Inline Below-the-Fold Experience Controls (Themes, Day/Night, Music, Map, Relics, Fullscreen, Replay) */}
        <KingdomToolbar
          theme={theme}
          onChangeTheme={handleChangeTheme}
          isNight={isNight}
          onToggleNight={handleToggleNight}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onOpenMap={() => setMapOpen(true)}
          onOpenRelics={() => setRelicsOpen(true)}
          onReplay={handleReplay}
          foundRelicsCount={foundRelics.length}
          statusNote={statusNote}
        />

        {/* SECTION 02 — FAIRYTALE PORTAL EXPERIENCE */}
        <Section02Portal
          opened={portalOpened}
          onSetOpened={setPortalOpened}
          onProceed={() => handleNavigate('couple')}
        />

        {/* SECTION 03 — ROYAL COUPLE INTRODUCTION */}
        <Section03Couple
          relicFound={foundRelics.includes('relic-couple-star')}
          onDiscoverRelic={handleDiscoverRelic}
        />

        {/* SECTION 04 — LIVE WEDDING COUNTDOWN */}
        <Section04Countdown onZeroReached={handleZeroCountdown} />

        {/* SECTION 05 — A NEW CHAPTER BEGINS */}
        <Section05NewChapter
          bookOpen={announcementBookOpen}
          onToggleBook={setAnnouncementBookOpen}
        />

        {/* SECTION 06 — OUR FAIRYTALE STORY */}
        <Section06Storybook
          relicFound={foundRelics.includes('relic-story-butterfly')}
          onDiscoverRelic={handleDiscoverRelic}
        />

        {/* SECTION 07 — ROYAL WEDDING INVITATION */}
        <Section07Invitation onNavigate={handleNavigate} />

        {/* SECTION 08 — THE ENCHANTED GARDEN */}
        <Section08Garden
          relicFound={foundRelics.includes('relic-garden-heart')}
          onDiscoverRelic={handleDiscoverRelic}
        />

        {/* SECTION 09 — WISHES FROM THE HEART */}
        <Section09HeartWishes />

        {/* SECTION 10 — BLESSINGS AND ISLAMIC DUA */}
        <Section10IslamicDua
          relicFound={foundRelics.includes('relic-dua-star')}
          onDiscoverRelic={handleDiscoverRelic}
        />

        {/* SECTION 11 — MAGICAL GIFT BOX */}
        <Section12GiftBox
          opened={giftBoxOpened}
          onSetOpened={setGiftBoxOpened}
        />

        {/* SECTION 12 — INTERACTIVE WEDDING CAKE */}
        <Section13WeddingCake
          onCelebrate={handleMiniCelebration}
          relicFound={foundRelics.includes('relic-cake-heart')}
          onDiscoverRelic={handleDiscoverRelic}
        />

        {/* SECTION 13 — FLOWER WISHES GENERATOR & VIRTUAL BOUQUET CREATOR */}
        <Section14FlowerWishes />

        {/* SECTION 14 — MAGICAL WISH LANTERNS */}
        <Section15WishLanterns />

        {/* SECTION 15 — ROYAL CELEBRATION */}
        <Section17Celebration onLaunchGrandCelebration={handleGrandCelebration} />

        {/* SECTION 16 — PERSONALIZED WEDDING CARD */}
        <Section18GreetingCard />

        {/* SECTION 17 — FAIRYTALE MEMORIES GALLERY */}
        <Section19Gallery
          relicFound={foundRelics.includes('relic-gallery-butterfly')}
          onDiscoverRelic={handleDiscoverRelic}
        />
      </main>

      {/* SECTION 18 — THE CLOSING CHAPTER */}
      <Section20Closing
        onReplay={handleReplay}
        onOpenMap={() => setMapOpen(true)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default App;
