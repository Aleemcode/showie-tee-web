'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { RiseText, Reveal } from './Reveal';

export const SERVICES = [
  { n: '01', t: 'New builds & turnkey homes', lead: 'From foundation to finishes, ready to move in.', d: 'Houses, duplexes, estates and commercial buildings delivered under one contract, with structure, services and finishes managed by one team.', tags: ['Residential', 'Commercial', 'Turnkey', 'Estates'], img: '/media/foundation.jpg', label: 'Build' },
  { n: '02', t: 'Government & public projects', lead: 'Schools, clinics and public buildings, delivered to standard.', d: 'We deliver contracts for federal, state and local government, with the documentation, reporting and site discipline public projects demand.', tags: ['Federal', 'State', 'Local government', 'Institutions'], img: '/media/government.jpg', label: 'Public' },
  { n: '03', t: 'Civil & infrastructure works', lead: 'Roads, drainage and the services underneath.', d: 'Estate and access roads, interlock paving, culverts and drainage, perimeter fencing, water supply and other public utilities.', tags: ['Roads', 'Drainage', 'Bridges', 'Utilities'], img: '/media/civil.jpg', label: 'Civil' },
  { n: '04', t: 'Renovation & interior fit-out', lead: 'Modernise what you have, properly.', d: 'Remodels, extensions and complete interiors for homes, offices and shops, including interior design, decoration and furnishing.', tags: ['Remodels', 'Extensions', 'Interior design', 'Furnishing'], img: '/media/interior.jpg', label: 'Renovate' },
  { n: '05', t: 'Property development', lead: 'Land to lettable, with one partner.', d: 'Site acquisition support, development planning and delivery, with estate agency services to sell or let the finished property.', tags: ['Development', 'Estate agency', 'Turnkey sales'], img: '/media/land.jpg', label: 'Develop' },
  { n: '06', t: 'Project & facility management', lead: 'Supervised on site, looked after long after.', d: 'Independent supervision, quality and safety walk-throughs, scheduling and reporting, plus planned maintenance after handover.', tags: ['Supervision', 'QA & safety', 'Maintenance'], img: '/media/supervision.jpg', label: 'Manage' },
];

export default function Services() {
  const [open, setOpen] = useState(0);
  const [shown, setShown] = useState(0);
  const s = SERVICES[shown];
  return (
    <section id="services" className="py-[clamp(80px,10vw,160px)]">
      <div className="wrap">
        <Reveal><span className="chip"><b>01</b>What do you do?</span></Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end">
          <h2 className="display text-[clamp(40px,5.6vw,88px)] text-teal"><RiseText text="Six services." /><br /><span className="text-steel"><RiseText text="One accountable team." delay={0.15} /></span></h2>
          <Reveal delay={0.2}><p className="max-w-[420px] text-[17px] leading-relaxed text-steel">Use one service or all six. Either way you get one contract, one programme and one person who answers the phone.</p></Reveal>
        </div>

        <div className="mt-[clamp(48px,6vw,90px)] grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="relative hidden lg:block">
            <div className="sticky top-[100px] aspect-[4/4.4] overflow-hidden rounded-2xl bg-teal">
              <AnimatePresence mode="popLayout">
                <motion.img key={s.img} src={s.img} alt="" className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
              </AnimatePresence>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(1,43,45,0.75))]" />
              <AnimatePresence mode="wait">
                <motion.div key={s.n} className="absolute bottom-6 left-7 font-sora text-[120px] font-[700] leading-none tracking-[-0.05em] text-white" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>{s.n}</motion.div>
              </AnimatePresence>
              <div className="kicker absolute bottom-8 right-7 text-white">{s.label}</div>
            </div>
          </div>
          <div className="border-t border-stone">
            {SERVICES.map((x, i) => {
              const on = i === open;
              return (
                <div key={x.n} className="border-b border-stone">
                  <button onClick={() => { setOpen(on ? -1 : i); setShown(i); }} className="group flex w-full items-center gap-5 py-6 text-left" aria-expanded={on}>
                    <span className="kicker w-8 text-steel">{x.n}</span>
                    <span className={`flex-1 font-sora text-[clamp(22px,2.3vw,34px)] font-[600] tracking-[-0.02em] transition-colors ${on ? 'text-teal' : 'text-steel group-hover:text-teal'}`}>{x.t}</span>
                    <span className={`grid h-8 w-8 place-items-center rounded-full transition-colors ${on ? 'bg-lime text-teal' : 'border border-stone text-teal'}`}>{on ? <Minus size={15} /> : <Plus size={15} />}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                        <div className="pb-8 pl-[52px] pr-4">
                          <img src={x.img} alt="" className="mb-5 aspect-video w-full rounded-xl object-cover lg:hidden" />
                          <div className="font-[600] text-char">{x.lead}</div>
                          <p className="mt-2 max-w-[560px] text-[16px] leading-relaxed text-steel">{x.d}</p>
                          <div className="mt-4 flex flex-wrap gap-2">{x.tags.map((t) => (<span key={t} className="rounded-full bg-mist px-3 py-1 text-[13px] text-teal">{t}</span>))}</div>
                          <a href="#quote" className="kicker mt-5 inline-flex items-center gap-2 border-b-[1.5px] border-teal pb-1 text-teal">Price this service <ArrowUpRight size={14} /></a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
