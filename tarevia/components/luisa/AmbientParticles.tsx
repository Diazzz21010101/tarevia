'use client';

import type { CSSProperties } from 'react';

const PARTICLES = Array.from({ length: 26 }, (_, index) => ({
  x: (index * 37 + 11) % 100,
  y: (index * 53 + 7) % 100,
  size: 1.2 + (index % 4) * 0.55,
  delay: (index * 1.17) % 14,
  duration: 13 + (index % 7) * 2.4,
  drift: index % 2 === 0 ? 18 + (index % 5) * 6 : -(12 + (index % 6) * 5),
  opacity: 0.18 + (index % 5) * 0.08,
}));

export default function AmbientParticles() {
  return (
    <div className="lv-dust" aria-hidden="true">
      {PARTICLES.map((particle, index) => (
        <span
          key={index}
          className={`lv-dust-dot ${index % 5 === 0 ? 'is-bright' : ''}`}
          style={
            {
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              '--size': `${particle.size}px`,
              '--delay': `${particle.delay}s`,
              '--duration': `${particle.duration}s`,
              '--drift': `${particle.drift}px`,
              '--opacity': particle.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
