'use client';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SITE } from '@/lib/brand';

const ease = [0.16, 1, 0.3, 1] as const;
const CLIENTS = ['Federal government', 'State government', 'Local government', 'Private clients', 'Developers'];

export default function HeroB() {
  const r = useReducedMotion();
  const fade = (d: number) => (r ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease } });
  return (
    <section className="pt-[80px]">
      <div className="px-[clamp(10px,1.4vw,20px)]">
        <div className="relative h-[clamp(600px,88vh,900px)] overflow-hidden rounded-[clamp(18px,2vw,30px)] bg-deep">
          <video className="absolute inset-0 h-full w-full object-cover" src="/media/hero-loop.mp4" poster="/media/hero-poster.jpg" autoPlay muted loop playsInline />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(1,43,45,0.82)_0%,rgba(1,43,45,0.45)_55%,rgba(1,43,45,0.1)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(1,43,45,0.7))]" />

          <div className="relative flex h-full flex-col justify-end px-[clamp(20px,4vw,64px)] pb-[clamp(28px,5vw,64px)]">
            <motion.div {...fade(0.1)} className="kicker mb-6 flex items-center gap-2 text-[#cfe3df]"><span className="h-2 w-2 rounded-full bg-lime" />General contractor · {SITE.area}</motion.div>
            <motion.h1 {...fade(0.2)} className="display max-w-[1000px] text-[clamp(42px,7vw,112px)] text-white">
              We build what<br />Nigeria <span className="text-lime">needs next.</span>
            </motion.h1>
            <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <motion.div {...fade(0.35)}>
                <p className="max-w-[540px] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-[#dbe9e6]">Homes, offices, schools, clinics, roads and drainage, planned, built and looked after by one accountable team for private clients and every tier of government.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#quote" className="btn btn-lime">Get a price in 24h <span className="ico"><ArrowUpRight size={16} /></span></a>
                  <a href="#services" className="btn btn-line text-white">What we do</a>
                </div>
              </motion.div>

              {/* sample fortnightly report card: shows what clients receive */}
              <motion.div {...fade(0.5)} className="hidden w-[340px] shrink-0 rounded-2xl bg-white p-5 text-char shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] lg:block">
                <div className="kicker flex justify-between text-steel"><span>Sample site report</span><span>Week 06</span></div>
                <div className="mt-3 font-sora text-[19px] font-[600] text-teal">Primary health centre</div>
                <div className="mt-4 flex items-center justify-between text-[13px]"><span className="text-steel">Progress</span><span className="font-[600] text-teal">64%</span></div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full w-[64%] rounded-full bg-lime" /></div>
                <ul className="mt-4 space-y-2 text-[13.5px]">
                  {['Roof structure complete', 'Electrical first fix underway', 'On programme and on budget'].map((t) => (
                    <li key={t} className="flex items-center gap-2"><span className="grid h-4 w-4 place-items-center rounded-full bg-teal text-lime"><Check size={10} /></span>{t}</li>
                  ))}
                </ul>
                <div className="kicker mt-4 border-t border-stone pt-3 text-steel">Sent to you every fortnight</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 py-7">
        <span className="kicker text-steel">We deliver for</span>
        {CLIENTS.map((c) => (<span key={c} className="font-sora text-[15px] font-[600] text-teal">{c}</span>))}
      </div>
    </section>
  );
}
