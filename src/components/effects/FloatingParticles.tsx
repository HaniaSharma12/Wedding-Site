import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface FloatingParticlesProps {
  isNight: boolean;
}

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  kind: 'star' | 'rose-petal' | 'hydrangea-petal' | 'mote';
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({ isNight }) => {
  const reduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  if (reduced) return null;

  const count = isMobile ? 12 : 24;
  const particles: Particle[] = Array.from({ length: count }, (_, i) => {
    const seed = (i * 37 + 13) % 100;
    const seed2 = (i * 61 + 7) % 100;
    const kinds: Particle['kind'][] = ['star', 'rose-petal', 'hydrangea-petal', 'mote'];
    const kind = isNight && i % 2 === 0 ? 'star' : kinds[i % kinds.length];
    return {
      id: i,
      left: seed,
      top: seed2,
      size: kind === 'star' ? 6 + (i % 5) * 1.5 : 7 + (i % 4) * 2.5,
      duration: 14 + (i % 7) * 3.5,
      delay: -(i * 1.9),
      kind,
    };
  });

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => {
        if (p.kind === 'star') {
          return (
            <svg
              key={p.id}
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`absolute animate-twinkle ${
                isNight ? 'text-[#f6e8d5]/70' : 'text-[var(--color-accent-soft)]/35'
              }`}
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                animationDuration: `${3 + (p.id % 4)}s`,
                animationDelay: `${Math.abs(p.delay) % 4}s`,
              }}
            >
              <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
            </svg>
          );
        }

        if (p.kind === 'rose-petal' || p.kind === 'hydrangea-petal') {
          return (
            <span
              key={p.id}
              className="absolute block rounded-tl-full rounded-br-full"
              style={{
                left: `${p.left}%`,
                top: '-5%',
                width: `${p.size}px`,
                height: `${p.size * 1.35}px`,
                background:
                  p.kind === 'rose-petal'
                    ? isNight
                      ? 'rgba(176, 48, 68, 0.38)'
                      : 'rgba(142, 30, 46, 0.28)'
                    : isNight
                    ? 'rgba(246, 240, 228, 0.34)'
                    : 'rgba(246, 236, 222, 0.72)',
                animation: `petalFall ${p.duration}s linear ${p.delay}s infinite`,
                boxShadow:
                  p.kind === 'hydrangea-petal'
                    ? '0 0 6px rgba(201,155,155,0.22)'
                    : 'none',
              }}
            />
          );
        }

        return (
          <span
            key={p.id}
            className="absolute rounded-full animate-float-slow"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size * 0.7}px`,
              height: `${p.size * 0.7}px`,
              background: isNight
                ? 'radial-gradient(circle, rgba(246,220,232,0.7) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(201,155,155,0.45) 0%, transparent 70%)',
              animationDuration: `${5 + (p.id % 5)}s`,
              animationDelay: `${Math.abs(p.delay) % 3}s`,
            }}
          />
        );
      })}
    </div>
  );
};
