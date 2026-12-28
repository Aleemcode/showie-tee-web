'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { SITE } from '@/lib/brand';
import { EmblemOutline } from './Emblem';
import { Reveal, RiseText } from './Reveal';

const Q = [
  { k: 'need', q: 'What are you planning?', o: ['New build / turnkey', 'Government or public project', 'Roads, drainage & civil works', 'Renovation or extension', 'Interior design & fit-out', 'Property development', 'Facility management', 'Something else'] },
  { k: 'stage', q: 'Where are you now?', o: ['Just an idea', 'Land secured', 'Drawings ready', 'Approvals in place', 'Work already started', 'Tender / RFQ issued'] },
  { k: 'budget', q: 'Rough budget?', o: ['Under ₦25m', '₦25m – ₦100m', '₦100m – ₦500m', 'Over ₦500m', 'Not sure yet'] },
];

export default function Quote({ num = '05' }: { num?: string }) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Record<string, string>>({});
  const [c, setC] = useState({ name: '', phone: '', location: '', note: '' });
  useEffect(() => {
    const on = (e: Event) => { setA((p) => ({ ...p, need: matchNeed((e as CustomEvent<string>).detail) })); setStep(1); };
    window.addEventListener('st-need', on);
    return () => window.removeEventListener('st-need', on);
  }, []);
  const pick = (k: string, v: string) => { setA({ ...a, [k]: v }); setTimeout(() => setStep((s) => Math.min(3, s + 1)), 180); };
  const msg = `Hello Showie-Tee, I'd like a quote.\n\nProject: ${a.need ?? '-'}\nStage: ${a.stage ?? '-'}\nBudget: ${a.budget ?? '-'}\nLocation: ${c.location || '-'}\nName: ${c.name || '-'}\nPhone: ${c.phone || '-'}\n${c.note ? `\nNotes: ${c.note}` : ''}`;
  const ready = c.name.trim() && c.phone.trim();
  return (
    <section id="quote" className="dark relative overflow-hidden bg-teal py-[clamp(80px,10vw,160px)] text-white">
      <EmblemOutline size="min(60vw,760px)" stroke="#0b6a6e" className="pointer-events-none absolute -left-[12vw] bottom-[-12vw]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-start">
        <div>
          <Reveal><span className="chip">{num ? <b>{num}</b> : <span className="ml-2 h-2 w-2 rounded-full bg-lime" />}What will it cost?</span></Reveal>
          <h2 className="display mt-8 text-[clamp(44px,6.2vw,96px)]"><RiseText text="Get a price" /><br /><span className="text-lime"><RiseText text="in 24 hours." delay={0.15} /></span></h2>
          <Reveal delay={0.2}><p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-[#c9dbd8]">Four quick questions. A real person reads every request and replies with a budget range by the next working day.</p></Reveal>
          <div className="mt-12 grid max-w-[560px] gap-6 sm:grid-cols-2 border-t border-[#1d5e61] pt-6">
            <div><div className="kicker text-[#8fb2ae]">Rather talk?</div><a href={`tel:${SITE.tel}`} className="mt-2 block text-[18px]">{SITE.phone}</a></div>
            <div><div className="kicker text-[#8fb2ae]">Or write</div><a href={`mailto:${SITE.email}`} className="mt-2 block text-[16px]">{SITE.email.split('@')[0]}<wbr />@{SITE.email.split('@')[1]}</a></div>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="relative rounded-2xl bg-white p-[clamp(20px,3vw,36px)] text-char shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)]">
            <div className="kicker flex items-center justify-between text-steel">
              <div className="flex items-center gap-3">
                <span className="whitespace-nowrap">{step + 1} / 4</span>
                <div role="progressbar" aria-label="Quote form progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of 4`} className="h-1.5 w-24 overflow-hidden rounded-full bg-stone">
                  <div className="h-full rounded-full bg-lime transition-all duration-500" style={{ width: `${((step + 1) / 4) * 100}%` }} />
                </div>
              </div>
              {step > 0 && <button onClick={() => setStep(step - 1)} className="flex items-center gap-1 text-teal"><ArrowLeft size={14} />Back</button>}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
                {step < 3 ? (
                  <>
                    <h3 className="mt-3 font-sora text-[28px] font-[600] tracking-[-0.02em] text-teal">{Q[step].q}</h3>
                    <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {Q[step].o.map((o) => {
                        const on = a[Q[step].k] === o;
                        return (
                          <button key={o} onClick={() => pick(Q[step].k, o)} className={`flex items-center justify-between rounded-lg border px-4 py-3.5 text-left text-[15px] transition-colors ${on ? 'border-teal bg-mist' : 'border-stone hover:border-teal'}`}>
                            {o}<span className={`grid h-5 w-5 place-items-center rounded-full border ${on ? 'border-teal bg-teal text-lime' : 'border-stone'}`}>{on && <Check size={12} />}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="mt-3 font-sora text-[28px] font-[600] tracking-[-0.02em] text-teal">Where should we reply?</h3>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <Field label="Your name" v={c.name} on={(v) => setC({ ...c, name: v })} />
                      <Field label="Phone / WhatsApp" v={c.phone} on={(v) => setC({ ...c, phone: v })} type="tel" />
                      <Field label="Project location (city, state)" v={c.location} on={(v) => setC({ ...c, location: v })} className="sm:col-span-2" />
                      <label className="sm:col-span-2 block"><span className="kicker text-steel">Anything else? (optional)</span>
                        <textarea value={c.note} onChange={(e) => setC({ ...c, note: e.target.value })} rows={3} className="mt-1.5 w-full rounded-lg border border-stone px-3.5 py-3 text-[15px] outline-none focus:border-teal" />
                      </label>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a aria-disabled={!ready} href={ready ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}` : undefined} target="_blank" rel="noreferrer" className={`btn btn-lime ${ready ? '' : 'pointer-events-none opacity-50'}`}><MessageCircle size={16} />Send on WhatsApp</a>
                      <a aria-disabled={!ready} href={ready ? `mailto:${SITE.email}?subject=${encodeURIComponent('Quote request: ' + (a.need ?? 'project'))}&body=${encodeURIComponent(msg)}` : undefined} className={`btn btn-line text-teal ${ready ? '' : 'pointer-events-none opacity-50'}`}><Mail size={16} />Send by email</a>
                    </div>
                    <p className="mt-4 text-[13px] text-steel">Your details are only used to reply to this request.</p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
            {step < 3 && (
              <div className="mt-8 flex justify-end">
                <button onClick={() => setStep(step + 1)} disabled={!a[Q[step].k]} className="btn btn-lime disabled:opacity-40">Next <span className="ico"><ArrowUpRight size={16} /></span></button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, v, on, type = 'text', className = '' }: { label: string; v: string; on: (v: string) => void; type?: string; className?: string }) {
  return (
    <label className={`block ${className}`}><span className="kicker text-steel">{label}</span>
      <input type={type} value={v} onChange={(e) => on(e.target.value)} className="mt-1.5 w-full rounded-lg border border-stone px-3.5 py-3 text-[15px] outline-none focus:border-teal" />
    </label>
  );
}
function matchNeed(s: string) {
  const m: Record<string, string> = { 'New build': 'New build / turnkey', Renovation: 'Renovation or extension', 'Government project': 'Government or public project', 'Roads & drainage': 'Roads, drainage & civil works', 'Interior fit-out': 'Interior design & fit-out', 'Facility management': 'Facility management' };
  return m[s] ?? s;
}
