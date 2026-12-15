import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import SectionHeading from './SectionHeading';

const TILTS = [-5, 3, -2.5, 5];

export default function HiddenNotes({ secrets }) {
  const [open, setOpen] = useState(null);
  const [seen, setSeen] = useState(() => new Set());
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const reveal = (i) => {
    setOpen(i);
    setSeen((s) => new Set(s).add(i));
  };

  return (
    <section id="secrets" className="section secrets">
      <SectionHeading eyebrow={secrets.eyebrow} title={secrets.title} subtitle={secrets.hint} />

      <div className="secrets__row">
        {secrets.notes.map((note, i) => (
          <motion.button
            key={i}
            type="button"
            className={`folded-note${seen.has(i) ? ' is-seen' : ''}`}
            initial={{ opacity: 0, y: 36, rotate: TILTS[i % TILTS.length] }}
            whileInView={{ opacity: 1, y: 0, rotate: TILTS[i % TILTS.length] }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: i * 0.1 }}
            whileHover={{ y: -8, rotate: 0, scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => reveal(i)}
            aria-label={`Open note: ${note.label}`}
          >
            <span className="folded-note__crease" aria-hidden="true" />
            <span className="folded-note__heart" aria-hidden="true">
              <Heart size={14} strokeWidth={0} fill="currentColor" />
            </span>
            <span className="folded-note__label hand">{note.label}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="note-modal"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <motion.div
              className="note-paper"
              initial={{ opacity: 0, scale: 0.6, rotateX: -70, y: 40 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 150, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className="note-paper__close" onClick={close} aria-label="Close note">
                <X size={18} strokeWidth={1.5} />
              </button>
              <p className="note-paper__label">{secrets.notes[open].label}</p>
              <p className="note-paper__text hand">{secrets.notes[open].text}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
