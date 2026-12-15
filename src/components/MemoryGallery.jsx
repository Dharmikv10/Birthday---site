import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { asset } from '../utils/asset';

const TILTS = [-4, 3, -2, 4.5, -3.5, 2];

function Photo({ src, index }) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <div className="photo photo--placeholder">
        <ImagePlus size={26} strokeWidth={1.2} />
        <span className="photo__ph-title">Photo {index + 1}</span>
        <span className="photo__ph-path">public/{src || 'images/…'}</span>
      </div>
    );
  }
  return (
    <img
      className="photo"
      src={asset(src)}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function Caption({ photo, big = false }) {
  return (
    <div className={`polaroid__caption${big ? ' polaroid__caption--big' : ''}`}>
      <p className="hand">{photo.caption}</p>
      {photo.date && <p className="polaroid__date">{photo.date}</p>}
    </div>
  );
}

export default function MemoryGallery({ gallery }) {
  const { photos } = gallery;
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [active, close, step]);

  const current = active !== null ? photos[active] : null;

  return (
    <section id="memories" className="section gallery">
      <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} subtitle={gallery.subtitle} />

      <div className="gallery__grid">
        {photos.map((photo, i) => {
          const tilt = photo.rotate ?? TILTS[i % TILTS.length];
          return (
            <motion.div
              key={`${photo.src}-${i}`}
              className="gallery__cell"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.12, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <motion.div
                layoutId={`polaroid-${i}`}
                className="polaroid"
                role="button"
                tabIndex={0}
                aria-label={`Open photo: ${photo.caption}`}
                initial={{ rotate: tilt }}
                animate={{ rotate: tilt }}
                whileHover={{ rotate: 0, y: -10, scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                onClick={() => setActive(i)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setActive(i))}
              >
                <span className="tape" aria-hidden="true" />
                <div className="polaroid__frame">
                  <Photo src={photo.src} index={i} />
                </div>
                <Caption photo={photo} />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
          >
            <button type="button" className="lightbox__btn lightbox__close" onClick={close} aria-label="Close">
              <X size={20} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="lightbox__btn lightbox__prev"
              onClick={(e) => (e.stopPropagation(), step(-1))}
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="lightbox__btn lightbox__next"
              onClick={(e) => (e.stopPropagation(), step(1))}
              aria-label="Next photo"
            >
              <ChevronRight size={22} strokeWidth={1.5} />
            </button>

            <motion.div
              key={active}
              layoutId={`polaroid-${active}`}
              className="polaroid polaroid--big"
              onClick={(e) => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
            >
              <span className="tape" aria-hidden="true" />
              <div className="polaroid__frame">
                <Photo src={current.src} index={active} />
              </div>
              <Caption photo={current} big />
              {current.note && <p className="polaroid__note">{current.note}</p>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
