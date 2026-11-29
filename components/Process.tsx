'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Reveal, RiseText } from './Reveal';

const STEPS = [
  { when: 'Week 1', t: 'Survey', d: 'We start on site, not in a slide deck: soil, access, drawings, approvals and what success means for you.', out: 'Site report & brief' },
  { when: 'Week 2–3', t: 'Plan & price', d: 'Scope, programme and budget fixed in one coordinated plan, with risks priced and owned before work begins.', out: 'Fixed scope & programme' },
  { when: 'Every fortnight', t: 'Build & report', d: 'One accountable team runs the work and sends a written report with photos, progress and spend.', out: 'Progress reports' },
  { when: 'Handover', t: 'Deliver & maintain', d: 'Snag-free handover with documents and warranties, then planned maintenance if you want us to stay.', out: 'Keys, manuals & aftercare' },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const w = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section id="process" className="py-[clamp(80px,10vw,160px)]">
      <div className="wrap">
        <Reveal><span className="chip"><b>04</b>How does it work?</span></Reveal>
        <h2 className="display mt-8 text-[clamp(40px,5.6vw,88px)] text-teal"><RiseText text="Four steps." /><br /><span className="text-steel"><RiseText text="No surprises." delay={0.15} /></span></h2>
        <div ref={ref} className="relative mt-[clamp(48px,6vw,90px)]">
          <div className="absolute left-0 right-0 top-[7px] hidden h-[2px] bg-stone md:block"><motion.div className="h-full bg-lime" style={{ width: w }} /></div>
          <div className="grid gap-12 md:grid-cols-4 md:gap-8">
            {STEPS.map((s, k) => (
              <Reveal key={s.t} delay={k * 0.12}>
                <div className="relative">
                  <div className="h-4 w-4 rounded-full border-2 border-teal bg-conc" />
                  <div className="kicker mt-6 text-steel">{s.when}</div>
                  <div className="mt-2 font-sora text-[30px] font-[600] tracking-[-0.02em] text-teal"><span className="text-steel">{String(k + 1).padStart(2, '0')}</span> {s.t}</div>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-steel">{s.d}</p>
                  <div className="kicker mt-5 flex items-center gap-2 border-t border-stone pt-4 text-char"><span className="h-2 w-2 rounded-full bg-lime" />{s.out}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
