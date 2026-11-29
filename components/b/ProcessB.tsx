'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CircleCheck } from 'lucide-react';
import { Reveal } from '../Reveal';

const STEPS = [
  { t: 'Survey', when: 'Week 1', d: 'We start on site: soil, access, drawings, approvals and what success looks like for you.', out: 'Site report and brief', img: '/media/land.jpg' },
  { t: 'Plan & price', when: 'Weeks 2–3', d: 'Scope, programme and budget fixed in one plan, with risks priced and owned before work begins.', out: 'Fixed scope and programme', img: '/media/frame.jpg' },
  { t: 'Build & report', when: 'Every fortnight', d: 'One accountable team runs the work and sends you a written report with photos, progress and spend.', out: 'Fortnightly progress reports', img: '/media/management.jpg' },
  { t: 'Hand over & maintain', when: 'Handover', d: 'A snag-free handover with documents and warranties, then planned maintenance if you want us to stay.', out: 'Keys, manuals and aftercare', img: '/media/handover.jpg' },
];

export default function ProcessB() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <section id="process" className="dark bg-teal py-[clamp(72px,9vw,140px)] text-white">
      <div className="wrap">
        <Reveal><h2 className="display text-[clamp(38px,5vw,80px)]">How a project runs.<br /><span className="text-lime">Four clear steps.</span></h2></Reveal>

        {/* step tabs */}
        <div className="mt-[clamp(36px,5vw,64px)] grid grid-cols-2 gap-2 md:grid-cols-4">
          {STEPS.map((x, k) => {
            const on = k === i;
            return (
              <button key={x.t} onClick={() => setI(k)} aria-pressed={on} className={`rounded-xl border p-4 text-left transition-colors ${on ? 'border-lime bg-lime text-teal' : 'border-[#1d5e61] text-[#cfe3df] hover:border-lime'}`}>
                <div className={`kicker ${on ? 'text-teal' : 'text-[#7fa5a1]'}`}>Step {k + 1} · {x.when}</div>
                <div className="mt-2 font-sora text-[18px] font-[600]">{x.t}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl bg-[#033f42]">
          <AnimatePresence mode="wait">
            <motion.div key={i} className="grid lg:grid-cols-[1.1fr_1fr]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <img src={s.img} alt="" className="aspect-[16/10] h-full w-full object-cover" />
              <div className="flex flex-col justify-between gap-8 p-[clamp(24px,3.4vw,48px)]">
                <div>
                  <div className="font-sora text-[64px] font-[700] leading-none tracking-[-0.05em] text-lime">0{i + 1}</div>
                  <div className="mt-4 font-sora text-[30px] font-[600] tracking-[-0.02em]">{s.t}</div>
                  <p className="mt-3 max-w-[460px] text-[16.5px] leading-relaxed text-[#b8cfcc]">{s.d}</p>
                  <div className="mt-6 flex items-center gap-2 text-[15px]"><CircleCheck size={18} className="text-lime" />You get: {s.out}</div>
                </div>
                <div className="flex items-center justify-between border-t border-[#1d5e61] pt-5">
                  <div className="flex gap-1.5">{STEPS.map((_, k) => (<span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-8 bg-lime' : 'w-3 bg-[#1d5e61]'}`} />))}</div>
                  <div className="flex gap-2">
                    <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} aria-label="Previous step" className="grid h-11 w-11 place-items-center rounded-full border border-[#2c6a6d] hover:border-lime disabled:opacity-30"><ArrowLeft size={17} /></button>
                    <button onClick={() => setI(Math.min(STEPS.length - 1, i + 1))} disabled={i === STEPS.length - 1} className="flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-[14px] font-[600] text-teal disabled:opacity-30">Next step <ArrowRight size={16} /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
