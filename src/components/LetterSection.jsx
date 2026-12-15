import { motion } from 'framer-motion';
import { PressedFlower } from './Illustrations';

const ease = [0.22, 0.61, 0.36, 1];

const reveal = {
  initial: { opacity: 0, y: 18, filter: 'blur(4px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 1.1, ease },
};

export default function LetterSection({ letter }) {
  return (
    <section id="letter" className="section letter-section">
      <div className="letter-stage">
        <div className="letter-shadow">
          <motion.article
            className="letter-paper"
            initial={{ opacity: 0, y: 70, rotateX: -16, scaleY: 0.92 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scaleY: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 1.5, ease }}
          >
            <motion.div
              className="letter-paper__flower"
              initial={{ opacity: 0, rotate: -8 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.6, ease }}
            >
              <PressedFlower />
            </motion.div>

            <motion.p className="letter-date" {...reveal}>
              {letter.date}
            </motion.p>
            <motion.p className="letter-greeting" {...reveal}>
              {letter.greeting}
            </motion.p>

            {letter.paragraphs.map((text, i) => (
              <motion.p key={i} className="letter-para" {...reveal}>
                {text}
              </motion.p>
            ))}

            <motion.p className="letter-closing" {...reveal}>
              {letter.closing}
            </motion.p>
            <motion.p
              className="letter-signature"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1.4, ease }}
            >
              {letter.signature}
            </motion.p>
            {letter.postscript && (
              <motion.p className="letter-ps" {...reveal}>
                P.S. {letter.postscript}
              </motion.p>
            )}
          </motion.article>
        </div>
      </div>
    </section>
  );
}
