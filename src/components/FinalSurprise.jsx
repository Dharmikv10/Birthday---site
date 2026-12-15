import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { FinaleArt, HeartIcon, Star4 } from './Illustrations';

const ease = [0.22, 0.61, 0.36, 1];

function Burst() {
  const bits = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const angle = (i / 22) * Math.PI * 2 + (i % 2) * 0.15;
        const dist = 120 + ((i * 53) % 110);
        return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 30, heart: i % 3 === 0, d: (i % 5) * 0.04 };
      }),
    []
  );
  return (
    <div className="burst" aria-hidden="true">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="burst__bit"
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
          animate={{ x: b.x, y: b.y, opacity: 0, scale: 1, rotate: b.x }}
          transition={{ duration: 2.2, delay: b.d, ease: 'easeOut' }}
        >
          {b.heart ? <HeartIcon size={14} color="#e0a3ab" /> : <Star4 size={14} color="#f2d9a4" />}
        </motion.span>
      ))}
    </div>
  );
}

export default function FinalSurprise({ finale }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="finale" className="section finale">
      <div className="finale__glow" aria-hidden="true" />
      <div className="finale__stars" aria-hidden="true">
        {Array.from({ length: 26 }, (_, i) => (
          <span
            key={i}
            className="twinkle"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 7) * 0.45}s`,
              width: 2 + (i % 3),
              height: 2 + (i % 3),
            }}
          />
        ))}
      </div>

      <SectionHeading eyebrow={finale.eyebrow} title={finale.title} light />

      <div className="finale__body">
        {finale.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            className="finale__para"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 1.2, ease }}
          >
            {p}
          </motion.p>
        ))}
      </div>

      <div className="finale__art-wrap">
        <FinaleArt />
        <AnimatePresence>{revealed && <Burst />}</AnimatePresence>
      </div>

      <div className="finale__reveal">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.button
              key="btn"
              type="button"
              className="btn-ghost"
              onClick={() => setRevealed(true)}
              exit={{ opacity: 0, y: -8 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Sparkles size={15} strokeWidth={1.4} />
              <span>{finale.buttonLabel}</span>
            </motion.button>
          ) : (
            <motion.p
              key="line"
              className="finale__final hand"
              initial={{ opacity: 0, y: 16, filter: 'blur(8px)', scale: 0.96 }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
              transition={{ duration: 1.8, delay: 0.3, ease }}
            >
              {finale.finalLine}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
