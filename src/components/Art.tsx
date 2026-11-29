import type React from 'react';
import { SOURCES } from '../data/sources';

/** Deterministic pseudo-random generator so artwork is identical on every render. */
export function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** Class helper for step-based reveals. */
export const rv = (step: number, n: number, extra = '') => `rv${step >= n ? ' on' : ''}${extra ? ' ' + extra : ''}`;

export function Skyline({
  seed = 7,
  width = 1920,
  height = 420,
  color = '#14121E',
  windows = false,
  windowColor = '#FFAC76',
}: {
  seed?: number;
  width?: number;
  height?: number;
  color?: string;
  windows?: boolean;
  windowColor?: string;
}) {
  const r = rng(seed);
  const blds: { x: number; w: number; h: number }[] = [];
  let x = -20;
  while (x < width) {
    const w = 40 + r() * 110;
    const tall = r() > 0.82;
    const h = (tall ? 0.6 + r() * 0.4 : 0.18 + r() * 0.42) * height;
    blds.push({ x, w, h });
    x += w + r() * 6;
  }
  const lights: { x: number; y: number; o: number }[] = [];
  if (windows) {
    blds.forEach((b) => {
      for (let wy = height - b.h + 14; wy < height - 10; wy += 16) {
        for (let wx = b.x + 8; wx < b.x + b.w - 8; wx += 13) {
          const v = r();
          if (v > 0.72) lights.push({ x: wx, y: wy, o: 0.35 + v * 0.6 });
        }
      }
    });
  }
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} preserveAspectRatio="none" aria-hidden="true">
      {blds.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={height - b.h} width={b.w} height={b.h} fill={color} />
          {b.h > height * 0.6 && <rect x={b.x + b.w / 2 - 2} y={height - b.h - 26} width={4} height={26} fill={color} />}
        </g>
      ))}
      {lights.map((l, i) => (
        <rect key={i} x={l.x} y={l.y} width={6} height={8} fill={windowColor} opacity={l.o} />
      ))}
    </svg>
  );
}

export function Palm({ height = 520, color = '#08080D', lean = 0, style }: { height?: number; color?: string; lean?: number; style?: React.CSSProperties }) {
  const w = height * 0.62;
  const topX = w / 2 + lean;
  const topY = height * 0.16;
  const leaves = [-170, -140, -110, -75, -40, -10, 20];
  return (
    <svg viewBox={`0 0 ${w} ${height}`} width={w} height={height} style={style} aria-hidden="true">
      <path
        d={`M ${w / 2 - 10} ${height} Q ${w / 2 + lean * 0.2} ${height * 0.55} ${topX - 4} ${topY} L ${topX + 5} ${topY} Q ${w / 2 + lean * 0.25 + 8} ${height * 0.55} ${w / 2 + 12} ${height} Z`}
        fill={color}
      />
      {leaves.map((a, i) => {
        const rad = (a * Math.PI) / 180;
        const len = height * (0.28 + (i % 2) * 0.05);
        const ex = topX + Math.cos(rad) * len;
        const ey = topY + Math.abs(Math.cos(rad)) * len * 0.45 + 10;
        const cx = topX + Math.cos(rad) * len * 0.55;
        const cy = topY + Math.sin(rad) * len * 0.35 - 18;
        return <path key={i} d={`M ${topX} ${topY} Q ${cx} ${cy} ${ex} ${ey} Q ${cx} ${cy + 58} ${topX} ${topY + 16} Z`} fill={color} />;
      })}
    </svg>
  );
}

export function Sun({ size = 520 }: { size?: number }) {
  const bands = [0.56, 0.64, 0.71, 0.77, 0.82, 0.87, 0.91, 0.95];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id="sunG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE3B8" />
          <stop offset="0.45" stopColor="#FFAC76" />
          <stop offset="1" stopColor="#E87BAE" />
        </linearGradient>
        <mask id="sunM">
          <rect width="100" height="100" fill="white" />
          {bands.map((b, i) => (
            <rect key={i} x="0" y={b * 100} width="100" height={0.6 + i * 0.32} fill="black" />
          ))}
        </mask>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#sunG)" mask="url(#sunM)" />
    </svg>
  );
}

/** Original, abstract character bust used for the fictional players. */
export function Avatar({ variant, size = 360 }: { variant: 'A' | 'B'; size?: number }) {
  const warm = variant === 'A';
  const skin = warm ? '#E9B48F' : '#C99A7E';
  const hoodie = warm ? '#FFAC76' : '#8469D4';
  const hoodieShade = warm ? '#E87BAE' : '#4B3C8C';
  const glow = warm ? '#FFAC76' : '#8469D4';
  return (
    <svg viewBox="0 0 200 220" width={size} height={size * 1.1} aria-hidden="true">
      <defs>
        <radialGradient id={`halo${variant}`} cx="50%" cy="40%" r="55%">
          <stop offset="0" stopColor={glow} stopOpacity="0.55" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="95" r="95" fill={`url(#halo${variant})`} />
      <path d="M 28 220 Q 30 150 100 140 Q 170 150 172 220 Z" fill={hoodie} />
      <path d="M 70 142 Q 100 175 130 142 Q 118 160 100 162 Q 82 160 70 142 Z" fill={hoodieShade} />
      <path d="M 92 165 L 90 200 M 108 165 L 110 200" stroke="#F5F2EC" strokeWidth="2" opacity="0.7" />
      <rect x="88" y="118" width="24" height="28" rx="8" fill={skin} />
      <ellipse cx="100" cy="92" rx="34" ry="40" fill={skin} />
      {warm ? (
        <path d="M 64 88 Q 62 46 102 46 Q 140 46 136 86 Q 128 66 104 64 Q 80 64 64 88 Z" fill="#2A1E2E" />
      ) : (
        <path d="M 62 96 Q 56 44 100 42 Q 146 44 138 96 Q 134 70 120 62 Q 112 76 84 70 Q 70 76 62 96 Z" fill="#1A1626" />
      )}
      <path d="M 60 94 Q 60 38 100 36 Q 140 38 140 94" fill="none" stroke="#08080D" strokeWidth="7" />
      <rect x="52" y="84" width="16" height="30" rx="7" fill="#08080D" />
      <rect x="132" y="84" width="16" height="30" rx="7" fill="#08080D" />
      <rect x="135" y="90" width="4" height="18" rx="2" fill={glow} />
      {warm ? (
        <>
          <path d="M 84 94 Q 89 90 94 94" stroke="#2A1E2E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 106 94 Q 111 90 116 94" stroke="#2A1E2E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 92 110 Q 100 115 108 110" stroke="#2A1E2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="89" cy="94" r="3" fill="#1A1626" />
          <circle cx="111" cy="94" r="3" fill="#1A1626" />
          <path d="M 83 101 Q 89 104 95 101 M 105 101 Q 111 104 117 101" stroke="#8469D4" strokeWidth="1.6" fill="none" opacity="0.8" />
          <path d="M 93 113 L 107 113" stroke="#1A1626" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function Cite({ id, extra }: { id: string; extra?: string }) {
  const s = SOURCES[id];
  if (!s) return null;
  return (
    <a className="cite" href={s.url} target="_blank" rel="noreferrer" title={s.apa.replace(/\*/g, '')}>
      <span className="cite-dot" />
      {s.short}
      {extra ? ` · ${extra}` : ''}
    </a>
  );
}

/** Renders APA text where *...* marks italics and a trailing URL becomes a link. */
export function Apa({ text }: { text: string }) {
  const parts = text.split('*');
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <em key={i}>{p}</em> : <span key={i}>{linkify(p)}</span>))}
    </>
  );
}

function linkify(s: string) {
  const m = s.match(/(https?:\/\/\S+)$/);
  if (!m) return s;
  const url = m[1];
  return (
    <>
      {s.slice(0, s.length - url.length)}
      <a href={url} target="_blank" rel="noreferrer">
        {url}
      </a>
    </>
  );
}

export function Tag({ children, tone = 'default' }: { children: React.ReactNode; tone?: 'default' | 'warn' | 'ok' | 'info' }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}
