import { useEffect, useState } from 'react';

const ITEMS = [
  { id: 'intro', label: 'Welcome' },
  { id: 'memories', label: 'Memories' },
  { id: 'letter', label: 'Letter' },
  { id: 'secrets', label: 'Secrets' },
  { id: 'finale', label: 'Ending' },
];

export default function SectionNav() {
  const [current, setCurrent] = useState('intro');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="section-nav" aria-label="Sections">
      {ITEMS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={current === id ? 'is-active' : ''}
          aria-label={`Go to ${label}`}
          aria-current={current === id ? 'true' : undefined}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="section-nav__tip">{label}</span>
        </button>
      ))}
    </nav>
  );
}
