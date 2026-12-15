import { useMemo } from 'react';

// Small deterministic pseudo-random so SSR/StrictMode renders stay stable.
const rand = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const PETAL_TONES = ['#f1c9cc', '#e8b2b9', '#f7dcd7', '#ecc4b8'];

export default function FloatingDecorations() {
  const { petals, glows } = useMemo(() => {
    const small = typeof window !== 'undefined' && window.innerWidth < 640;
    const pCount = small ? 9 : 16;
    const gCount = small ? 10 : 20;
    return {
      petals: Array.from({ length: pCount }, (_, i) => ({
        left: rand(i + 1) * 100,
        size: 10 + rand(i + 20) * 14,
        dur: 16 + rand(i + 40) * 14,
        delay: -rand(i + 60) * 30,
        drift: (rand(i + 80) - 0.5) * 220,
        spin: 180 + rand(i + 100) * 360,
        tone: PETAL_TONES[i % PETAL_TONES.length],
        opacity: 0.35 + rand(i + 120) * 0.35,
      })),
      glows: Array.from({ length: gCount }, (_, i) => ({
        left: rand(i + 200) * 100,
        top: rand(i + 220) * 100,
        size: 3 + rand(i + 240) * 5,
        dur: 5 + rand(i + 260) * 6,
        delay: -rand(i + 280) * 10,
      })),
    };
  }, []);

  return (
    <div className="decor" aria-hidden="true">
      {glows.map((g, i) => (
        <span
          key={`g${i}`}
          className="decor__glow"
          style={{
            left: `${g.left}%`,
            top: `${g.top}%`,
            width: g.size,
            height: g.size,
            animationDuration: `${g.dur}s`,
            animationDelay: `${g.delay}s`,
          }}
        />
      ))}
      {petals.map((p, i) => (
        <span
          key={`p${i}`}
          className="decor__petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.25,
            background: p.tone,
            opacity: p.opacity,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
            '--spin': `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}
