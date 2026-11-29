'use client';
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';

export default function FilmReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const r = useReducedMotion();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const inset = useTransform(scrollYProgress, [0, 0.55], r ? ['0%', '0%'] : ['9%', '0%']);
  const radius = useTransform(scrollYProgress, [0, 0.55], r ? [0, 0] : [28, 0]);
  const clip = useTransform([inset, radius] as never, ([i, rad]: [string, number]) => `inset(${i} ${i} ${i} ${i} round ${rad}px)`);
  const textY = useTransform(scrollYProgress, [0.25, 0.7], ['40px', '0px']);
  const textO = useTransform(scrollYProgress, [0.25, 0.6], [0, 1]);
  return (
    <section ref={ref} className="relative h-[220vh] bg-conc" aria-label="Brand film">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0 bg-deep" style={{ clipPath: clip }}>
          <video className="absolute inset-0 h-full w-full object-cover" src="/media/hero-loop.mp4" poster="/media/hero-poster.jpg" autoPlay muted loop playsInline />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,43,45,0.15)_30%,rgba(1,43,45,0.85))]" />
          <motion.div className="absolute inset-x-0 bottom-0" style={{ y: textY, opacity: textO }}>
            <div className="wrap flex flex-col gap-6 pb-[clamp(32px,6vw,80px)] md:flex-row md:items-end md:justify-between">
              <h2 className="display max-w-[900px] text-[clamp(40px,6.4vw,104px)] text-white">From cleared land<br /><span className="text-lime">to keys in hand.</span></h2>
              <button onClick={() => setOpen(true)} className="group flex items-center gap-4 self-start text-white md:self-auto">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-lime text-teal transition-transform duration-500 group-hover:scale-110"><Play size={22} fill="currentColor" /></span>
                <span className="kicker">Watch the film · 60s</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-deep/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <button className="absolute right-5 top-5 text-white" aria-label="Close film"><X size={30} /></button>
            <video className="max-h-[85vh] w-full max-w-[1400px] rounded-xl" src="/media/brand-film.mp4" controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
