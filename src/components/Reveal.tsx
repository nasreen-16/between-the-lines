import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  align = 'center',
}: {
  eyebrow?: string;
  title: string;
  align?: 'center' | 'left';
}) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      {eyebrow && (
        <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">{eyebrow}</p>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-300 mt-3 leading-tight">
        {title}
      </h2>
      <div
        className={
          align === 'center'
            ? 'mx-auto mt-4 flex items-center justify-center gap-2'
            : 'mt-4 flex items-center gap-2'
        }
      >
        <span className="h-px w-8 bg-mauve-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-blush-300" />
        <span className="h-px w-8 bg-mauve-300" />
      </div>
    </Reveal>
  );
}
