import { motion } from 'framer-motion';
import { Divider } from './Illustrations';

export default function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  return (
    <motion.header
      className={`section-heading${light ? ' section-heading--light' : ''}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      <Divider className="section-heading__divider" />
      {subtitle && <p className="section-heading__sub hand">{subtitle}</p>}
    </motion.header>
  );
}
