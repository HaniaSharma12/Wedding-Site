import React, { useState } from 'react';
import { Download, Share2, Check, Copy } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { COUPLE_NAMES, WEDDING_DATE_DISPLAY } from '../../config/themes';
import { SectionHeading } from '../shared/SectionHeading';
import { ResilientImage } from '../shared/ResilientImage';
import { audioEngine } from '../../utils/audio';

type CardStyleId = 'pearl' | 'conservatory' | 'moonlit';

interface CardStyle {
  id: CardStyleId;
  name: string;
  image: string;
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  ink: string;
  muted: string;
  accent: string;
  border: string;
  dark: boolean;
}

const CARD_STYLES: CardStyle[] = [
  {
    id: 'pearl',
    name: 'Pink Pearl',
    image: ASSETS.floralBouquet,
    bgTop: '#fff4f9',
    bgMid: '#fad8e6',
    bgBottom: '#f7c9dd',
    ink: '#341524',
    muted: '#693b50',
    accent: '#8e244d',
    border: '#c99b9b',
    dark: false,
  },
  {
    id: 'conservatory',
    name: 'Rose Garden',
    image: ASSETS.enchantedGarden,
    bgTop: '#fff6f9',
    bgMid: '#f9e3ec',
    bgBottom: '#f4d1e0',
    ink: '#341524',
    muted: '#693b50',
    accent: '#8b1b2b',
    border: '#b88f88',
    dark: false,
  },
  {
    id: 'moonlit',
    name: 'Moonlit Rose',
    image: ASSETS.moonlitPalace,
    bgTop: '#2b101e',
    bgMid: '#3d172b',
    bgBottom: '#250d1a',
    ink: '#fff9fc',
    muted: '#e5bfd0',
    accent: '#f6dce8',
    border: '#dfb5b8',
    dark: true,
  },
];

const MESSAGE_PRESETS = [
  'Heartfelt congratulations on your wedding date being fixed for 17 January 2027! Wishing you a lifetime of peace, Barakah, and enduring joy.',
  'May your marriage bloom like deep red velvet roses and soft cream hydrangeas — warm, graceful, and timeless.',
  'So excited to celebrate 17 January 2027! May every chapter ahead shine brighter than the last.',
];

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

export const Section18GreetingCard: React.FC = () => {
  const [styleId, setStyleId] = useState<CardStyleId>('pearl');
  const [senderName, setSenderName] = useState('With warmest love');
  const [message, setMessage] = useState(MESSAGE_PRESETS[0]);
  const [downloading, setDownloading] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  const activeStyle = CARD_STYLES.find((s) => s.id === styleId) || CARD_STYLES[0];

  const shareText = `Congratulations to ${COUPLE_NAMES} on their wedding date being fixed for ${WEDDING_DATE_DISPLAY}! ${message.trim()}${
    senderName.trim() ? ` — ${senderName.trim()}` : ''
  }`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleDownloadPng = async () => {
    setDownloading(true);
    setDownloadNote(null);

    try {
      // Ensure web fonts are loaded when available
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const W = 1200;
      const H = 1560;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      // Base vertical pastel or nocturnal gradient
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, activeStyle.bgTop);
      grad.addColorStop(0.5, activeStyle.bgMid);
      grad.addColorStop(1, activeStyle.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Subtle star sparks in corners
      ctx.fillStyle = activeStyle.border;
      ctx.globalAlpha = activeStyle.dark ? 0.45 : 0.35;
      const stars = [
        [150, 140, 10],
        [1050, 140, 10],
        [180, 1400, 8],
        [1020, 1400, 8],
        [600, 96, 9],
      ];
      for (const [sx, sy, sr] of stars) {
        ctx.beginPath();
        ctx.moveTo(sx, sy - sr);
        ctx.lineTo(sx + sr * 0.3, sy - sr * 0.3);
        ctx.lineTo(sx + sr, sy);
        ctx.lineTo(sx + sr * 0.3, sy + sr * 0.3);
        ctx.lineTo(sx, sy + sr);
        ctx.lineTo(sx - sr * 0.3, sy + sr * 0.3);
        ctx.lineTo(sx - sr, sy);
        ctx.lineTo(sx - sr * 0.3, sy - sr * 0.3);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Double Royal Border
      ctx.strokeStyle = activeStyle.border;
      ctx.lineWidth = 3;
      ctx.strokeRect(52, 52, W - 104, H - 104);
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.7;
      ctx.strokeRect(70, 70, W - 140, H - 140);
      ctx.globalAlpha = 1;

      // Arched Real-Flower Artwork Window at Top
      const archX = 180;
      const archY = 148;
      const archW = W - 360;
      const archH = 440;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(archX, archY + archH);
      ctx.lineTo(archX, archY + archW * 0.28);
      ctx.quadraticCurveTo(archX, archY, archX + archW / 2, archY);
      ctx.quadraticCurveTo(archX + archW, archY, archX + archW, archY + archW * 0.28);
      ctx.lineTo(archX + archW, archY + archH);
      ctx.closePath();
      ctx.clip();

      try {
        const img = await loadImage(activeStyle.image);
        const scale = Math.max(archW / img.width, archH / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, archX + (archW - dw) / 2, archY + (archH - dh) / 2, dw, dh);
      } catch {
        ctx.fillStyle = '#dcc8f0';
        ctx.fillRect(archX, archY, archW, archH);
      }
      ctx.restore();

      // Arch stroke frame
      ctx.strokeStyle = activeStyle.border;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(archX, archY + archH);
      ctx.lineTo(archX, archY + archW * 0.28);
      ctx.quadraticCurveTo(archX, archY, archX + archW / 2, archY);
      ctx.quadraticCurveTo(archX + archW, archY, archX + archW, archY + archW * 0.28);
      ctx.lineTo(archX + archW, archY + archH);
      ctx.closePath();
      ctx.stroke();

      // Typography
      ctx.textAlign = 'center';

      ctx.fillStyle = activeStyle.muted;
      ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('WEDDING DATE FIXED  ·  A BEAUTIFUL BEGINNING', W / 2, 668);

      ctx.fillStyle = activeStyle.accent;
      ctx.font = '400 66px "Great Vibes", Georgia, cursive';
      ctx.fillText('Congratulations', W / 2, 764);

      ctx.fillStyle = activeStyle.ink;
      ctx.font = '600 94px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(COUPLE_NAMES, W / 2, 876);

      // Divider rule
      ctx.strokeStyle = activeStyle.border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 200, 932);
      ctx.lineTo(W / 2 - 24, 932);
      ctx.moveTo(W / 2 + 24, 932);
      ctx.lineTo(W / 2 + 200, 932);
      ctx.stroke();

      // Center diamond
      ctx.fillStyle = activeStyle.accent;
      ctx.beginPath();
      ctx.moveTo(W / 2, 922);
      ctx.lineTo(W / 2 + 10, 932);
      ctx.lineTo(W / 2, 942);
      ctx.lineTo(W / 2 - 10, 932);
      ctx.closePath();
      ctx.fill();

      // Date
      ctx.fillStyle = activeStyle.ink;
      ctx.font = '500 44px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(WEDDING_DATE_DISPLAY.toUpperCase(), W / 2, 1004);

      // Personalized Congratulations Message
      ctx.fillStyle = activeStyle.muted;
      ctx.font = 'italic 400 34px "Cormorant Garamond", Georgia, serif';
      const lines = wrapCanvasText(
        ctx,
        `“${message.trim() || MESSAGE_PRESETS[0]}”`,
        W - 280
      ).slice(0, 5);
      lines.forEach((ln, i) => {
        ctx.fillText(ln, W / 2, 1110 + i * 50);
      });

      // Sender Signature
      if (senderName.trim()) {
        ctx.fillStyle = activeStyle.accent;
        ctx.font = '400 46px "Great Vibes", Georgia, cursive';
        ctx.fillText(`— ${senderName.trim()}`, W / 2, 1396);
      }

      ctx.fillStyle = activeStyle.muted;
      ctx.font = '400 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Wedding Date Celebration Keepsake  ·  17 January 2027', W / 2, 1456);

      // Trigger PNG download reliably
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/png', 1)
      );

      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Ambreen-and-Shehzad-17-Jan-2027-Card.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      } else {
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'Ambreen-and-Shehzad-17-Jan-2027-Card.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      audioEngine.playSparkle();
      setDownloadNote('High-resolution PNG card downloaded.');
    } catch {
      setDownloadNote('Unable to export PNG in this browser environment. Try copying the message instead.');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedShare(true);
      audioEngine.playChime();
      window.setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      setCopiedShare(false);
    }
  };

  return (
    <section
      id="greeting-card"
      aria-label="Personalized Wedding Card"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[var(--color-surface)]/65"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          number="16"
          kicker="Digital Keepsake Studio"
          scriptPhrase="Create & Share"
          title="Personalized Wedding Card"
          description="Customize a printable digital congratulations card celebrating their fixed wedding date, framed with real deep red roses and soft cream hydrangeas."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Customizer Form */}
          <div className="lg:col-span-5 rounded-2xl royal-card p-6 sm:p-8 space-y-6">
            <div>
              <span className="block text-xs font-medium text-[var(--color-ink)] mb-2">
                Card Edition
              </span>
              <div className="grid grid-cols-3 gap-2">
                {CARD_STYLES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setStyleId(st.id);
                      audioEngine.playPageTurn();
                    }}
                    aria-pressed={st.id === styleId}
                    className={`min-h-[42px] px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                      st.id === styleId
                        ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-white'
                        : 'bg-[var(--color-bg)] border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="card-sender" className="text-xs font-medium text-[var(--color-ink)]">
                  Signature / From
                </label>
                <span className="text-[11px] tabular-nums text-[var(--color-ink-muted)]">
                  {senderName.length}/40
                </span>
              </div>
              <input
                id="card-sender"
                type="text"
                maxLength={40}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name or family"
                className="w-full min-h-[44px] rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="card-msg" className="text-xs font-medium text-[var(--color-ink)]">
                  Congratulations Message
                </label>
                <span className="text-[11px] tabular-nums text-[var(--color-ink-muted)]">
                  {message.length}/180
                </span>
              </div>
              <textarea
                id="card-msg"
                rows={4}
                maxLength={180}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] resize-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {MESSAGE_PRESETS.map((preset, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMessage(preset)}
                    className="text-[11px] font-medium text-[var(--color-accent)] hover:underline underline-offset-2 px-1.5 py-1 cursor-pointer"
                  >
                    Preset {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={downloading}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[var(--color-accent)] text-white text-sm font-medium hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Preparing PNG…' : 'Download High-Quality PNG'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg)] text-xs sm:text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors whitespace-nowrap"
                >
                  <Share2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyShare}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg)] text-xs sm:text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedShare ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {downloadNote && (
              <p
                role="status"
                aria-live="polite"
                className="text-xs text-[var(--color-accent)] pt-1"
              >
                {downloadNote}
              </p>
            )}
          </div>

          {/* Right Live Responsive Card Preview */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              className="w-full max-w-md rounded-2xl p-4 sm:p-5 shadow-2xl border transition-colors duration-500"
              style={{
                background: `linear-gradient(155deg, ${activeStyle.bgTop} 0%, ${activeStyle.bgMid} 52%, ${activeStyle.bgBottom} 100%)`,
                borderColor: activeStyle.border,
              }}
            >
              <div
                className="rounded-xl border p-2.5"
                style={{ borderColor: activeStyle.border }}
              >
                <div
                  className="rounded-lg border px-5 py-6 sm:px-7 sm:py-8 text-center"
                  style={{ borderColor: `${activeStyle.border}aa` }}
                >
                  {/* Arched Botanical Frame */}
                  <div
                    className="mx-auto w-[84%] aspect-[16/10] rounded-t-[140px] overflow-hidden border mb-5 shadow-xs"
                    style={{ borderColor: activeStyle.border }}
                  >
                    <ResilientImage
                      src={activeStyle.image}
                      alt={`${activeStyle.name} real floral wedding card artwork`}
                      className="h-full w-full object-cover"
                      fallbackTitle={activeStyle.name}
                    />
                  </div>

                  <p
                    className="text-[10px] tracking-[0.2em]"
                    style={{ color: activeStyle.muted }}
                  >
                    WEDDING DATE FIXED &middot; A BEAUTIFUL BEGINNING
                  </p>

                  <p
                    className="mt-3 font-script text-3xl sm:text-4xl leading-none"
                    style={{ color: activeStyle.accent }}
                  >
                    Congratulations
                  </p>

                  <h3
                    className={`mt-1 font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight ${
                      activeStyle.dark ? 'text-golden-light' : 'text-golden-dark'
                    }`}
                  >
                    {COUPLE_NAMES}
                  </h3>

                  <div
                    className="my-3.5 flex items-center justify-center gap-3"
                    aria-hidden="true"
                  >
                    <span
                      className="h-px w-12"
                      style={{ backgroundColor: activeStyle.border }}
                    />
                    <span
                      className="h-2 w-2 rotate-45"
                      style={{ backgroundColor: activeStyle.accent }}
                    />
                    <span
                      className="h-px w-12"
                      style={{ backgroundColor: activeStyle.border }}
                    />
                  </div>

                  <p
                    className="font-serif-display text-lg sm:text-xl tracking-[0.12em]"
                    style={{ color: activeStyle.ink }}
                  >
                    {WEDDING_DATE_DISPLAY.toUpperCase()}
                  </p>

                  <p
                    className="mt-4 font-serif-display italic text-base sm:text-lg leading-relaxed min-h-[72px]"
                    style={{ color: activeStyle.muted }}
                  >
                    &ldquo;{message.trim() || MESSAGE_PRESETS[0]}&rdquo;
                  </p>

                  {senderName.trim() && (
                    <p
                      className="mt-4 font-script text-2xl sm:text-3xl leading-none"
                      style={{ color: activeStyle.accent }}
                    >
                      &mdash; {senderName.trim()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
