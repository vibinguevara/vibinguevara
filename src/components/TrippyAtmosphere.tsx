import React from 'react';

interface TrippyAtmosphereProps {
  active: boolean;
}

const LEAVES = [
  { left: '5%', delay: '0s', duration: '11s', size: 34, color: '#b8ff00' },
  { left: '16%', delay: '-3s', duration: '14s', size: 28, color: '#ff2e7e' },
  { left: '29%', delay: '-6s', duration: '12s', size: 38, color: '#00e5ff' },
  { left: '44%', delay: '-2s', duration: '15s', size: 30, color: '#ffe600' },
  { left: '58%', delay: '-8s', duration: '11.5s', size: 36, color: '#b8ff00' },
  { left: '72%', delay: '-4s', duration: '13.5s', size: 32, color: '#ff7a00' },
  { left: '84%', delay: '-1s', duration: '12.5s', size: 40, color: '#ff2e7e' },
  { left: '93%', delay: '-7s', duration: '14.5s', size: 26, color: '#00e5ff' },
];

const BUBBLES = [
  { left: '8%', delay: '0s', duration: '9s', size: 42 },
  { left: '20%', delay: '-4s', duration: '11s', size: 26 },
  { left: '34%', delay: '-2s', duration: '8.5s', size: 54 },
  { left: '49%', delay: '-6s', duration: '10.5s', size: 32 },
  { left: '63%', delay: '-1s', duration: '9.5s', size: 48 },
  { left: '76%', delay: '-5s', duration: '12s', size: 28 },
  { left: '88%', delay: '-3s', duration: '8.8s', size: 58 },
  { left: '95%', delay: '-7s', duration: '10s', size: 34 },
];

export const TrippyAtmosphere: React.FC<TrippyAtmosphereProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div className="trippy-atmosphere" aria-hidden="true">
      {/* Billowing Psychedelic Smoke Plumes */}
      <div className="trippy-smoke smoke-1" />
      <div className="trippy-smoke smoke-2" />
      <div className="trippy-smoke smoke-3" />
      <div className="trippy-smoke smoke-4" />

      {/* Drifting Neon Leaves */}
      {LEAVES.map((leaf, i) => (
        <svg
          key={`leaf-${i}`}
          className="trippy-leaf"
          viewBox="0 0 40 40"
          width={leaf.size}
          height={leaf.size}
          style={{
            left: leaf.left,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
          }}
        >
          <path
            d="M20 3 C31 9, 36 21, 20 37 C4 21, 9 9, 20 3 Z"
            fill={leaf.color}
            stroke="#0e0e14"
            strokeWidth="2.5"
          />
          <path d="M20 6 L20 36 M20 15 L12 20 M20 22 L28 26" stroke="#0e0e14" strokeWidth="2" />
        </svg>
      ))}

      {/* Rising Iridescent Bubbles */}
      {BUBBLES.map((bubble, i) => (
        <span
          key={`bubble-${i}`}
          className="trippy-bubble"
          style={{
            left: bubble.left,
            width: bubble.size,
            height: bubble.size,
            animationDelay: bubble.delay,
            animationDuration: bubble.duration,
          }}
        />
      ))}
    </div>
  );
};
