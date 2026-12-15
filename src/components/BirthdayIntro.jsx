import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Flower, Star4 } from './Illustrations';

const SPARKLES = [
  { x: 14, y: 22, s: 14, d: 0 },
  { x: 82, y: 18, s: 18, d: 0.9 },
  { x: 70, y: 62, s: 10, d: 1.6 },
  { x: 24, y: 70, s: 12, d: 2.2 },
  { x: 92, y: 44, s: 9, d: 0.4 },
  { x: 8, y: 48, s: 9, d: 1.2 },
  { x: 52, y: 12, s: 11, d: 2.8 },
  { x: 60, y: 84, s: 13, d: 1.9 },
];

const ease = [0.22, 0.61, 0.36, 1];

export default function BirthdayIntro({ intro, name }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yFlowerA = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yFlowerB = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section id="intro" className="intro" ref={ref}>
      <div className="intro__glow" aria-hidden="true" />

      <motion.div className="intro__flower intro__flower--a" style={{ y: yFlowerA }} aria-hidden="true">
        <Flower size={320} petal="#ecbcc1" className="spin-slow" />
      </motion.div>
      <motion.div className="intro__flower intro__flower--b" style={{ y: yFlowerB }} aria-hidden="true">
        <Flower size={240} petal="#f2d8a8" center="#c98b94" className="spin-slow reverse" />
      </motion.div>

      {SPARKLES.map((sp, i) => (
        <span key={i} className="intro__sparkle" style={{ left: `${sp.x}%`, top: `${sp.y}%` }} aria-hidden="true">
          <Star4 size={sp.s} className="twinkle" style={{ animationDelay: `${sp.d}s` }} />
        </span>
      ))}

      <motion.div className="intro__content" style={{ y: yText, opacity: fade }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
        >
          {intro.eyebrow}
        </motion.p>

        <motion.h1
          className="intro__heading"
          initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, delay: 0.25, ease }}
        >
          {intro.heading}
        </motion.h1>

        <motion.div
          className="intro__name-wrap"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.6, ease }}
        >
          <span className="intro__name">{name}</span>
          <svg className="intro__flourish" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M6 14 C60 2, 120 22, 180 9 S270 6, 294 13"
              fill="none"
              stroke="#c9a45c"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, delay: 1.4, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>

        <motion.p
          className="intro__line hand"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 1.5 }}
        >
          {intro.line}
        </motion.p>
      </motion.div>

      <motion.a
        href="#memories"
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1.2 }}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span>{intro.scrollHint}</span>
        <ChevronDown size={18} strokeWidth={1.4} className="bob" />
      </motion.a>
    </section>
  );
}
