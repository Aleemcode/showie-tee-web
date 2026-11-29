'use client';
import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useSpring } from 'motion/react';
import HScroll from './HScroll';
import { ITEMS, CATS } from '@/lib/work';
import { Reveal, RiseText } from './Reveal';

const STATS = [
  { v: '6', s: '', l: 'Service lines under one roof' },
  { v: '3', s: '', l: 'Tiers of government we deliver for' },
  { v: '1', s: '', l: 'Contract and point of responsibility' },
  { v: '24', s: 'h', l: 'Reply time on every enquiry' },
];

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
  return (
    <section id="work" className="dark overflow-x-clip bg-[#121a19] py-[clamp(80px,10vw,160px)] text-white">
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
      </div>
      <div className="mt-14">
        <HScroll items={ITEMS} cats={CATS} theme="dark" note="Images are illustrative. Our project gallery is coming soon." />
      </div>
    </section>
  );
}
