'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Building2, ClipboardCheck, FileText, HardHat, Landmark, MapPinned, ShieldCheck, Users } from 'lucide-react';
import { EmblemOutline } from './Emblem';
import { Reveal, RiseText } from './Reveal';

const TIERS = [
  { i: Landmark, t: 'Federal', d: 'Ministries, departments and agencies: public buildings, health and education facilities, and infrastructure.' },
  { i: Building2, t: 'State', d: 'State ministries and boards: schools, primary health care centres, roads, drainage and housing schemes.' },
  { i: MapPinned, t: 'Local government', d: 'Council projects: markets, feeder roads, culverts, boreholes and community buildings.' },
];
const PROOF = [
  { i: FileText, t: 'Procurement-ready', d: 'CAC-registered (RC 1865472), with full corporate documents on request.' },
  { i: ClipboardCheck, t: 'Reporting you can audit', d: 'Fortnightly written reports with photos, progress and spend against budget.' },
  { i: ShieldCheck, t: 'Documented safety', d: 'A written safety plan from day one, with PPE enforced on every site.' },
  { i: Users, t: 'Local people, local supply', d: 'We hire and buy locally wherever the project allows.' },
];

export default function Government() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const rot = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  return (
    <section id="government" ref={ref} className="dark relative overflow-hidden bg-teal py-[clamp(80px,10vw,160px)] text-white">
      <motion.div className="pointer-events-none absolute -right-[10vw] top-[6%] opacity-100" style={{ rotate: rot }}>
        <EmblemOutline size="min(70vw, 900px)" stroke="#0b6a6e" width={1.5} />
      </motion.div>
      <div className="wrap relative">
        <Reveal><span className="chip"><b>02</b>Who do you build for?</span></Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-[2fr_1fr] lg:items-end">
          <h2 className="display text-[clamp(40px,5.6vw,88px)]"><RiseText text="Trusted to build" /><br /><span className="text-lime"><RiseText text="for the public." delay={0.15} /></span></h2>
          <Reveal delay={0.2}><p className="max-w-[460px] text-[17px] leading-relaxed text-[#c9dbd8]">Public projects are a core part of our work. We deliver for federal, state and local government with the same people, the same standards and the same openness we bring to private clients.</p></Reveal>
        </div>

        <div className="mt-[clamp(48px,6vw,90px)] grid gap-4 md:grid-cols-3">
          {TIERS.map((x, k) => (
            <Reveal key={x.t} delay={k * 0.1}>
              <div className="group h-full rounded-2xl border border-[#1d5e61] bg-[#033f42] p-7 transition-colors duration-500 hover:border-lime">
                <x.i size={34} strokeWidth={1.5} className="text-lime" />
                <div className="mt-10 font-sora text-[28px] font-[600] tracking-[-0.02em]">{x.t}</div>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#b8cfcc]">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl lg:aspect-auto lg:h-full">
              <motion.img src="/media/government.jpg" alt="Site engineer and government official reviewing drawings at a completed public school" className="absolute inset-0 h-[124%] w-full object-cover" style={{ y }} />
              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-deep/80 px-4 py-2 kicker text-white backdrop-blur"><HardHat size={14} className="text-lime" />Handover walk-through</div>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {PROOF.map((x, k) => (
              <Reveal key={x.t} delay={k * 0.08}>
                <div className="h-full rounded-2xl bg-[#03393c] p-6">
                  <x.i size={24} strokeWidth={1.7} className="text-lime" />
                  <div className="mt-6 font-sora text-[19px] font-[600]">{x.t}</div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#b8cfcc]">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
