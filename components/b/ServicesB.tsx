'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { SERVICES } from '../Services';
import { Reveal } from '../Reveal';

export default function ServicesB() {
  const [i, setI] = useState(0);
  const s = SERVICES[i];
  const go = (d: number) => setI((v) => (v + d + SERVICES.length) % SERVICES.length);
  return (
    <section id="services" className="dark bg-deep py-[clamp(72px,9vw,140px)] text-white">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal><h2 className="display text-[clamp(38px,5vw,80px)]">Six services.<br /><span className="text-[#6f9592]">One standard.</span></h2></Reveal>
          <Reveal delay={0.1}><p className="max-w-[420px] text-[16.5px] leading-relaxed text-[#a9c2bf]">Choose a service to see what it covers. Use one, or let us run the whole project under a single contract.</p></Reveal>
        </div>

        <div className="mt-[clamp(40px,5vw,72px)] grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* list */}
          <div className="border-t border-[#174a4c]">
            {SERVICES.map((x, k) => {
              const on = k === i;
              return (
                <div key={x.n} className="border-b border-[#174a4c]">
                  <button onClick={() => setI(k)} aria-pressed={on} className="group flex w-full items-center gap-5 py-5 text-left">
                    <span className={`kicker w-8 ${on ? 'text-lime' : 'text-[#5f8784]'}`}>{x.n}</span>
                    <span className={`flex-1 font-sora text-[clamp(19px,1.8vw,26px)] font-[600] tracking-[-0.02em] transition-colors ${on ? 'text-white' : 'text-[#8fb0ad] group-hover:text-white'}`}>{x.t}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all ${on ? 'bg-lime text-teal' : 'border border-[#2c5c5e] text-[#8fb0ad] group-hover:border-lime group-hover:text-lime'}`}>
                      <ArrowRight size={16} className="hidden lg:block" />
                      <ChevronDown size={16} className={`transition-transform lg:hidden ${on ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  {/* mobile: details open under the row */}
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div className="overflow-hidden lg:hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                        <div className="pb-7">
                          <img src={x.img} alt="" className="aspect-video w-full rounded-xl object-cover" />
                          <div className="mt-4 font-[600]">{x.lead}</div>
                          <p className="mt-2 text-[15px] leading-relaxed text-[#a9c2bf]">{x.d}</p>
                          <a href="#quote" className="kicker mt-4 inline-flex items-center gap-2 text-lime">Price this service <ArrowUpRight size={14} /></a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* desktop panel */}
          <div className="hidden lg:block">
            <div className="overflow-hidden rounded-2xl bg-[#03393c]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.img key={s.img} src={s.img} alt="" className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} />
                </AnimatePresence>
                <span className="kicker absolute left-5 top-5 rounded-full bg-deep/80 px-3 py-1.5 backdrop-blur">{s.label}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={s.n} className="p-8" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <div className="font-sora text-[24px] font-[600] tracking-[-0.02em]">{s.lead}</div>
                  <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-[#a9c2bf]">{s.d}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{s.tags.map((t) => (<span key={t} className="rounded-full border border-[#2c5c5e] px-3 py-1 text-[13px] text-[#cfe3df]">{t}</span>))}</div>
                </motion.div>
              </AnimatePresence>
              <div className="flex items-center justify-between border-t border-[#174a4c] px-8 py-5">
                <a href="#quote" className="kicker inline-flex items-center gap-2 text-lime">Price this service <ArrowUpRight size={14} /></a>
                <div className="flex items-center gap-3">
                  <span className="kicker text-[#6f9592]">{s.n} / 06</span>
                  <button onClick={() => go(-1)} aria-label="Previous service" className="grid h-11 w-11 place-items-center rounded-full border border-[#2c5c5e] hover:border-lime hover:text-lime"><ArrowLeft size={17} /></button>
                  <button onClick={() => go(1)} aria-label="Next service" className="grid h-11 w-11 place-items-center rounded-full bg-lime text-teal"><ArrowRight size={17} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
