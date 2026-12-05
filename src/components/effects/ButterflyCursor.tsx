import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

export const ButterflyCursor: React.FC = () => {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100, angle: 0 });
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const lastSparkleRef = useRef(0);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const idRef = useRef(0);

  useEffect(() => {
    if (reduced || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    setEnabled(finePointer.matches);
    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    finePointer.addEventListener('change', onChange);
    return () => finePointer.removeEventListener('change', onChange);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;

    const colors = ['#C99B9B', '#DCC8F0', '#8E1E2E', '#F6DCE8', '#8271A5'];

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      const angle = Math.max(-28, Math.min(28, dx * 1.1));
      lastPosRef.current = { x: e.clientX, y: e.clientY };

      setPos({ x: e.clientX, y: e.clientY, angle });

      const now = performance.now();
      if (now - lastSparkleRef.current > 65 && (Math.abs(dx) > 2 || Math.abs(dy) > 2)) {
        lastSparkleRef.current = now;
        const id = ++idRef.current;
        const color = colors[id % colors.length];
        const size = 5 + (id % 4) * 2;
        setSparkles((prev) => [...prev.slice(-11), { id, x: e.clientX, y: e.clientY, size, color }]);
        window.setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 560);
      }
    };

    const onLeave = () => {
      setPos((p) => ({ ...p, x: -100, y: -100 }));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute block transition-all duration-500 ease-out"
          style={{
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            transform: 'translate(-50%, -50%) scale(0.3)',
            opacity: 0.72,
          }}
        >
          <svg viewBox="0 0 16 16" fill={s.color} className="w-full h-full">
            <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
          </svg>
        </span>
      ))}

      <div
        className="fixed left-0 top-0 transition-transform duration-100 ease-out will-change-transform"
        style={{
          transform: `translate3d(${pos.x + 14}px, ${pos.y - 18}px, 0) rotate(${pos.angle}deg)`,
          opacity: pos.x < 0 ? 0 : 0.88,
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="animate-wing drop-shadow-[0_2px_6px_rgba(130,113,165,0.45)]"
        >
          <path
            d="M12 10.5C10.4 6.2 5.8 3.6 3.2 6C0.8 8.2 2.2 12.2 6 13.1C3.3 14.1 2.8 17 4.9 18.4C7 19.7 10.3 17.7 12 14.3C13.7 17.7 17 19.7 19.1 18.4C21.2 17 20.7 14.1 18 13.1C21.8 12.2 23.2 8.2 20.8 6C18.2 3.6 13.6 6.2 12 10.5Z"
            fill="#DCC8F0"
            stroke="#8271A5"
            strokeWidth="0.9"
          />
          <circle cx="7.5" cy="9.2" r="1.4" fill="#8E1E2E" fillOpacity="0.6" />
          <circle cx="16.5" cy="9.2" r="1.4" fill="#8E1E2E" fillOpacity="0.6" />
          <line x1="12" y1="8" x2="12" y2="16.5" stroke="#584C6B" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
