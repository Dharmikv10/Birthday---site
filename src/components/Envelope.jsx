import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeartIcon } from './Illustrations';

// Sequence: closed -> opening (flap lifts, letter rises) -> leaving (scene fades) -> onDone
export default function Envelope({ name, tagline, buttonLabel, onStart, onDone }) {
  const [phase, setPhase] = useState('closed');
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    onStart?.(); // user gesture -> safe moment to start the music
    timers.current.push(setTimeout(() => setPhase('leaving'), 2300));
    timers.current.push(setTimeout(() => onDone?.(), 3300));
  };

  const scene =
    phase === 'leaving'
      ? { opacity: 0, scale: 1.18, filter: 'blur(8px)' }
      : { opacity: 1, scale: 1, filter: 'blur(0px)' };

  return (
    <motion.section
      className="envelope-scene"
      initial={{ opacity: 0, y: 24 }}
      animate={phase === 'closed' ? { opacity: 1, y: 0 } : scene}
      transition={{ duration: phase === 'leaving' ? 0.95 : 1.2, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <p className="eyebrow envelope-scene__tag">{tagline}</p>

      <div className={`envelope is-${phase}`}>
        <div className="envelope__back" />

        <div className="envelope__letter" aria-hidden="true">
          <span className="envelope__letter-heart">
            <HeartIcon size={18} color="#c98b94" />
          </span>
          <span className="envelope__letter-line" />
          <span className="envelope__letter-line" />
          <span className="envelope__letter-line short" />
        </div>

        <div className="envelope__front">
          <svg className="envelope__folds" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 100 L50 55" vectorEffect="non-scaling-stroke" />
            <path d="M100 100 L50 55" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="envelope__address">
            <span className="envelope__for">for</span>
            <span className="envelope__name hand">{name}</span>
            <span className="envelope__rule" />
          </div>
          <div className="envelope__stamp" aria-hidden="true">
            <HeartIcon size={16} color="#c98b94" />
          </div>
        </div>

        <div className="envelope__flap-wrap">
          <div className="envelope__flap" />
        </div>

        <button type="button" className="envelope__seal" onClick={open} aria-label={buttonLabel} tabIndex={-1}>
          <span className="envelope__seal-ring" />
          <HeartIcon size={22} color="#f6e3dd" />
        </button>
      </div>

      <button type="button" className="btn-open" onClick={open} disabled={phase !== 'closed'}>
        <span>{buttonLabel}</span>
        <ArrowRight size={16} strokeWidth={1.6} />
      </button>
    </motion.section>
  );
}
