'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Landmark } from 'lucide-react';
import { SITE } from '@/lib/brand';

const NEEDS = ['New build', 'Renovation', 'Government project', 'Roads & drainage', 'Interior fit-out', 'Facility management'];
const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const r = useReducedMotion();
  const [picked, setPicked] = useState<string | null>(null);
  const up = (d: number) => (r ? {} : { initial: { y: '105%' }, animate: { y: '0%' }, transition: { duration: 1.1, delay: d, ease } });
  return (
    <section className="relative pt-[68px]">
      <div className="wrap">
        {/* status strip */}
        <div className="kicker flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-stone py-4 text-steel">
          <span className="flex items-center gap-2 text-char"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-lime" /></span>Taking on projects for 2027</span>
          <span className="hidden sm:block">Replies within 24 hours</span>
          <span>{SITE.area}</span>
        </div>

        {/* headline */}
        <h1 className="display mt-[clamp(28px,5vw,64px)] text-[clamp(38px,9.6vw,150px)] text-teal">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="relative inline-block" {...up(0.1)}>
              Built right.
              <motion.span className="absolute left-0 right-[0.08em] bottom-[0.02em] h-[0.07em] origin-left bg-lime" initial={r ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.9, ease }} />
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em] text-steel">
            <motion.span className="inline-flex flex-wrap items-center gap-x-[0.18em]" {...up(0.22)}>
              Delivered
              <span className="relative inline-block h-[0.72em] w-[1.25em] overflow-hidden rounded-[0.14em] align-middle bg-teal">
                <video className="absolute inset-0 h-full w-full object-cover" src="/media/hero-loop.mp4" poster="/media/hero-poster.jpg" autoPlay muted loop playsInline />
              </span>
              <span className="text-teal">ready.</span>
            </motion.span>
          </span>
        </h1>

        {/* sub row */}
        <div className="mt-[clamp(28px,4vw,56px)] grid gap-10 pb-16 lg:grid-cols-[1.1fr_auto_1fr] lg:items-end">
          <motion.div initial={r ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.6, ease }}>
            <p className="max-w-[520px] text-[clamp(17px,1.35vw,20px)] leading-relaxed text-char">
              One accountable team for homes, commercial buildings, roads and public facilities. We deliver for private clients and for <strong className="font-[600] text-teal">federal, state and local government</strong>, from first survey to handover.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn btn-lime">Request a quote <span className="ico"><ArrowUpRight size={16} /></span></a>
              <a href="#work" className="btn btn-line text-teal">See our work</a>
            </div>
          </motion.div>

          <motion.div className="hidden lg:flex h-full items-end border-l border-stone pl-10 pr-6" initial={r ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}>
            <div>
              <Landmark className="text-teal" size={30} strokeWidth={1.6} />
              <div className="mt-3 font-sora text-[22px] font-[600] leading-tight text-teal">Government &amp;<br />public sector</div>
              <div className="kicker mt-2 text-steel">Federal · State · Local</div>
            </div>
          </motion.div>

          <motion.div className="rounded-2xl border border-stone bg-white p-5 shadow-[0_30px_60px_-30px_rgba(2,69,72,0.25)]" initial={r ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.75, ease }}>
            <div className="kicker flex justify-between text-steel"><span className="text-char">What are you planning?</span><span>Step 1 / 4</span></div>
            <div className="mt-4 flex flex-wrap gap-2">
              {NEEDS.map((n) => (
                <button key={n} onClick={() => setPicked(n)} className={`rounded-full border px-3.5 py-1.5 text-[14px] transition-colors ${picked === n ? 'border-teal bg-teal text-white' : 'border-stone hover:border-teal text-char'}`}>{n}</button>
              ))}
            </div>
            <a href="#quote" onClick={() => picked && window.dispatchEvent(new CustomEvent('st-need', { detail: picked }))} className="mt-5 flex items-center justify-between border-t border-stone pt-4 kicker text-char">
              Continue to a price <span className="grid h-8 w-8 place-items-center rounded-full bg-teal text-lime"><ArrowUpRight size={16} /></span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
