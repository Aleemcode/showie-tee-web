'use client';
import { motion, useReducedMotion } from 'motion/react';
export function Reveal({ children, delay = 0, y = 28, className = '' }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  const r = useReducedMotion();
  return (
    <motion.div className={className} initial={r ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
// splits text into words that rise in; the observed element is the unclipped wrapper
export function RiseText({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const r = useReducedMotion();
  return (
    <motion.span className={className} aria-label={text} initial={r ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-5% 0px' }}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]" aria-hidden>
          <motion.span className="inline-block" variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] } } }}>
            {w}{'\u00A0'}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
