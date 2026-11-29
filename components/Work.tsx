'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal, RiseText } from './Reveal';

const STATS = [
  { v: '6', s: '', l: 'Service lines under one roof' },
  { v: '3', s: '', l: 'Tiers of government we deliver for' },
  { v: '1', s: '', l: 'Contract and point of responsibility' },
  { v: '24', s: 'h', l: 'Reply time on every enquiry' },
];
const ITEMS = [
  { c: 'Public', t: 'Schools & health centres', m: 'Federal · State · LGA', img: '/media/government.jpg' },
  { c: 'Residential', t: 'Homes & estates', m: 'Turnkey delivery', img: '/media/handover.jpg' },
  { c: 'Civil', t: 'Estate roads & drainage', m: 'Paving · Kerbs · Culverts', img: '/media/civil.jpg' },
  { c: 'Commercial', t: 'Structural frames', m: 'Reinforced concrete', img: '/media/frame.jpg' },
  { c: 'Interiors', t: 'Offices & fit-out', m: 'Remodel · Finishes', img: '/media/interior.jpg' },
  { c: 'Residential', t: 'Foundations', m: 'Ground to slab', img: '/media/foundation.jpg' },
  { c: 'Public', t: 'Site supervision', m: 'QA · Safety · Reporting', img: '/media/management.jpg' },
];
const CATS = ['All', 'Public', 'Residential', 'Civil', 'Commercial', 'Interiors'];

function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const sp = useSpring(mv, { duration: 1800, bounce: 0 });
  const [n, setN] = useState(0);
  useEffect(() => sp.on('change', (v) => setN(Math.round(v))), [sp]);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mv.set(to); io.disconnect(); } }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [mv, to]);
  return <span ref={ref}>{n}<span className="text-lime">{suffix}</span></span>;
}

export default function Work() {
  const [cat, setCat] = useState('All');
  const track = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);
  const [prog, setProg] = useState(0);
  const items = ITEMS.filter((i) => cat === 'All' || i.c === cat);
  const onScroll = () => { const t = track.current; if (t) setProg(t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth)); };
  const nudge = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.6, behavior: 'smooth' });
  return (
    <section id="work" ref={sec} className="dark overflow-hidden bg-[#121a19] py-[clamp(80px,10vw,160px)] text-white">
      <div className="wrap">
        <Reveal><span className="chip"><b>03</b>What do you build?</span></Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end">
          <h2 className="display text-[clamp(40px,5.6vw,88px)]"><RiseText text="Homes, schools," /><br /><RiseText text="roads and more." delay={0.15} /></h2>
          <Reveal delay={0.2}><p className="max-w-[440px] text-[17px] leading-relaxed text-[#a9b8b5]">Residential, commercial, civil and public work, delivered by the same people you meet on day one.</p></Reveal>
        </div>
        <div className="mt-14 grid grid-cols-2 border-t border-[#2a3533] md:grid-cols-4">
          {STATS.map((s, k) => (
            <div key={s.l} className={`py-8 pr-4 ${k ? 'md:border-l md:pl-8' : ''} border-[#2a3533]`}>
              <div className="font-sora text-[clamp(52px,6vw,88px)] font-[600] leading-none tracking-[-0.04em]"><Count to={+s.v} suffix={s.s} /></div>
              <div className="kicker mt-3 text-[#8fa19e]">{s.l}</div>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (<button key={c} onClick={() => { setCat(c); track.current?.scrollTo({ left: 0 }); }} className={`rounded-full px-4 py-1.5 text-[14px] transition-colors ${c === cat ? 'bg-lime text-teal' : 'border border-[#2f3b39] text-[#d5dedc] hover:border-lime'}`}>{c}</button>))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => nudge(-1)} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full border border-[#2f3b39] hover:border-lime"><ArrowLeft size={18} /></button>
            <button onClick={() => nudge(1)} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full border border-[#2f3b39] hover:border-lime"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
      <div>
        <div ref={track} onScroll={onScroll} className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pl-[max(16px,calc((100vw-1440px)/2+48px))] pr-10" data-lenis-prevent-wheel>
          {items.map((it, k) => (
            <motion.article key={it.t} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: k * 0.05 }} className="group w-[min(78vw,460px)] shrink-0 snap-start">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <img src={it.img} alt={it.t} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                <span className="kicker absolute left-4 top-4 rounded-full bg-deep/80 px-3 py-1.5 text-white backdrop-blur">{it.c}</span>
              </div>
              <div className="kicker mt-4 flex justify-between text-[#8fa19e]"><span>{String(k + 1).padStart(2, '0')}</span><span>{it.m}</span></div>
              <h3 className="mt-2 font-sora text-[24px] font-[600] tracking-[-0.02em]">{it.t}</h3>
            </motion.article>
          ))}
        </div>
      </div>
      <div className="wrap mt-8 flex items-center gap-6">
        <div className="h-[2px] flex-1 bg-[#2a3533]"><div className="h-full bg-lime transition-[width] duration-200" style={{ width: `${Math.max(8, prog * 100)}%` }} /></div>
        <span className="kicker text-[#8fa19e]">Project gallery coming soon</span>
      </div>
    </section>
  );
}
