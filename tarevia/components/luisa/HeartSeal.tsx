'use client';

import { useId } from 'react';

type HeartSealProps = {
  className?: string;
  title?: string;
  decorative?: boolean;
};

export default function HeartSeal({
  className = '',
  title = 'Sello de los Dos Corazones',
  decorative = false,
}: HeartSealProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const waxId = `wax-${uid}`;
  const goldId = `gold-${uid}`;
  const shineId = `shine-${uid}`;

  return (
    <svg
      className={`lv-heart-seal ${className}`.trim()}
      viewBox="0 0 120 120"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      focusable="false"
    >
      <defs>
        <radialGradient id={waxId} cx="32%" cy="22%" r="82%">
          <stop offset="0%" stopColor="#9a3b45" />
          <stop offset="45%" stopColor="#772330" />
          <stop offset="100%" stopColor="#460f19" />
        </radialGradient>
        <linearGradient id={goldId} x1="16%" y1="8%" x2="84%" y2="94%">
          <stop offset="0%" stopColor="#f3dfb2" />
          <stop offset="42%" stopColor="#caa15c" />
          <stop offset="100%" stopColor="#8f6932" />
        </linearGradient>
        <linearGradient id={shineId} x1="18%" y1="10%" x2="65%" y2="65%">
          <stop offset="0%" stopColor="#ffe8c3" stopOpacity=".26" />
          <stop offset="100%" stopColor="#ffe8c3" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M60 5c12.5 0 19.6 5.7 28 12.2 8.5 6.5 17.6 12.8 19.8 24.1 2.2 11.4-3.3 20.4-9.2 28.4-5.9 8-11.6 18.1-22.3 23.4-10.7 5.3-22.3 5.3-33 0-10.7-5.3-16.4-15.4-22.3-23.4-5.9-8-11.4-17-9.2-28.4C13.9 30 23 23.7 31.5 17.2 39.9 10.7 47.5 5 60 5Z"
        fill={`url(#${waxId})`}
      />
      <path
        d="M60 5c12.5 0 19.6 5.7 28 12.2 8.5 6.5 17.6 12.8 19.8 24.1 2.2 11.4-3.3 20.4-9.2 28.4-5.9 8-11.6 18.1-22.3 23.4-10.7 5.3-22.3 5.3-33 0-10.7-5.3-16.4-15.4-22.3-23.4-5.9-8-11.4-17-9.2-28.4C13.9 30 23 23.7 31.5 17.2 39.9 10.7 47.5 5 60 5Z"
        fill={`url(#${shineId})`}
      />
      <ellipse cx="40" cy="27" rx="16" ry="9" fill="#ffd9c4" opacity=".1" transform="rotate(-34 40 27)" />

      <circle cx="60" cy="60" r="45.6" fill="none" stroke={`url(#${goldId})`} strokeWidth="1" strokeDasharray="1.2 3.4" opacity=".72" />
      <circle cx="60" cy="60" r="39" fill="none" stroke={`url(#${goldId})`} strokeWidth=".75" opacity=".55" />

      <g stroke={`url(#${goldId})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(-24 60 64)" strokeWidth="2.2">
          <path d="M60 82C44.8 70.5 35 59.7 35 48.8 35 39.9 41.7 33 50.2 33c4.8 0 8.5 2.4 9.8 6 1.3-3.6 5-6 9.8-6 8.5 0 15.2 6.9 15.2 15.8 0 10.9-9.8 21.7-25 33.2Z" />
        </g>
        <g transform="rotate(24 60 64)" strokeWidth="1.35" opacity=".9">
          <path d="M60 82C44.8 70.5 35 59.7 35 48.8 35 39.9 41.7 33 50.2 33c4.8 0 8.5 2.4 9.8 6 1.3-3.6 5-6 9.8-6 8.5 0 15.2 6.9 15.2 15.8 0 10.9-9.8 21.7-25 33.2Z" />
        </g>
        <path d="M60 18.5 61.6 24l5.5 1.6-5.5 1.6-1.6 5.5-1.6-5.5-5.5-1.6 5.5-1.6Z" fill={`url(#${goldId})`} stroke="none" opacity=".92" />
        <path d="M60 54.6v18.8M50.7 63.9h18.6" strokeWidth=".7" opacity=".4" />
        <circle cx="60" cy="64" r="2.15" fill="#4d111b" stroke={`url(#${goldId})`} strokeWidth=".8" />
      </g>

      <g fill="#f6e1b5" opacity=".26">
        <circle cx="29" cy="57" r=".8" />
        <circle cx="35" cy="77" r=".65" />
        <circle cx="84" cy="36" r=".7" />
        <circle cx="91" cy="69" r=".8" />
        <circle cx="44" cy="91" r=".6" />
        <circle cx="77" cy="86" r=".55" />
      </g>
    </svg>
  );
}
