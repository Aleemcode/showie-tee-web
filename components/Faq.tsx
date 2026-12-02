'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { Reveal, RiseText } from './Reveal';

const F = [
  { q: 'What size of project do you take on?', a: 'Anything from a single-room renovation to multi-building public projects and estate infrastructure. If a job is outside what we do well, we will say so on the first call.' },
  { q: 'Do you work on government contracts?', a: 'Yes. Public work for federal, state and local government is a core part of what we do: schools, health facilities, public buildings, roads and drainage. We can provide corporate documents for procurement on request.' },
  { q: 'How quickly can you give me a price?', a: 'You will get a budget range within one working day of your request. A detailed, fixed quotation follows a site visit and review of your drawings.' },
  { q: 'Who will I actually deal with?', a: 'One named project lead from survey to handover. They run the site team, send your reports and answer your calls.' },
  { q: 'Which areas do you cover?', a: 'We are based in Osogbo, Osun State, and work across Nigeria. Tell us where your site is and we will confirm the plan for it.' },
  { q: 'What happens after handover?', a: 'You receive your documents, warranties and a snag list closed out in writing. If you want, we stay on with planned maintenance and facility management.' },
];

export default function Faq({ num = '06' }: { num?: string }) {
  const [o, setO] = useState(0);
  return (
    <section id="faq" className="py-[clamp(80px,10vw,160px)]">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Reveal><span className="chip">{num ? <b>{num}</b> : <span className="ml-2 h-2 w-2 rounded-full bg-lime" />}Anything else?</span></Reveal>
          <h2 className="display mt-8 text-[clamp(40px,4.6vw,72px)] text-teal"><RiseText text="Straight answers." /></h2>
        </div>
        <div className="border-t border-stone">
          {F.map((f, i) => (
            <div key={f.q} className="border-b border-stone">
              <button onClick={() => setO(o === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={o === i}>
                <span className="font-sora text-[clamp(18px,1.6vw,22px)] font-[600] text-char">{f.q}</span>
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${o === i ? 'bg-lime text-teal' : 'border border-stone text-teal'}`}>{o === i ? <Minus size={15} /> : <Plus size={15} />}</span>
              </button>
              <AnimatePresence initial={false}>
                {o === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                    <p className="max-w-[640px] pb-7 text-[16px] leading-relaxed text-steel">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
