import { motion } from 'framer-motion';
import Reveal, { EASE } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  children: React.ReactNode;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, children, align = 'center' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'flex flex-col items-center text-center' : 'flex flex-col items-start'}>
      <motion.span
        className="eyebrow"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
      >
        <motion.span
          className="inline-block h-px w-8 bg-gold"
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
          transition={{ duration: 0.7, ease: EASE }}
        />
        {eyebrow}
        <motion.span
          className="inline-block h-px w-8 bg-gold"
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
          transition={{ duration: 0.7, ease: EASE }}
        />
      </motion.span>
      <Reveal delay={0.1}>
        <h2 className="section-h2 mt-4 font-display font-medium text-ivory">{children}</h2>
      </Reveal>
    </div>
  );
}
