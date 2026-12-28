'use client';
import { Building2, ClipboardCheck, FileText, HardHat, Landmark, MapPinned, ShieldCheck, Users } from 'lucide-react';
import { Reveal } from '../Reveal';

const TIERS = [
  { i: Landmark, t: 'Federal', d: 'Public buildings, health and education facilities, and infrastructure for ministries, departments and agencies.' },
  { i: Building2, t: 'State', d: 'Schools, primary health care centres, roads, drainage and housing schemes for state ministries and boards.' },
  { i: MapPinned, t: 'Local government', d: 'Markets, feeder roads, culverts, boreholes and community buildings for councils.' },
];
const CHECKS = [
  { i: FileText, t: 'CAC-registered', d: 'RC 1865472. Corporate documents ready for procurement.' },
  { i: ClipboardCheck, t: 'Fortnightly reports', d: 'Photos, progress and spend against budget.' },
  { i: ShieldCheck, t: 'Written safety plan', d: 'PPE enforced on every site from day one.' },
  { i: Users, t: 'Local hiring', d: 'Local labour and supply wherever possible.' },
];

export default function GovB() {
  return (
    <section id="government">
      {/* statement band */}
      <div className="bg-lime py-[clamp(64px,8vw,120px)]">
        <div className="wrap">
          <Reveal><span className="kicker flex items-center gap-2 text-teal"><Landmark size={15} />Government &amp; public sector</span></Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[1150px] font-sora text-[clamp(30px,4.2vw,64px)] font-[600] leading-[1.06] tracking-[-0.03em] text-teal">
              Public projects deserve private-sector discipline. We bring both, for federal, state and local government.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="py-[clamp(64px,8vw,120px)]">
        <div className="wrap">
          <div className="grid gap-4 md:grid-cols-3">
            {TIERS.map((x, k) => (
              <Reveal key={x.t} delay={k * 0.08}>
                <div className="h-full rounded-2xl border border-stone bg-white p-7">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-teal text-lime"><x.i size={22} strokeWidth={1.7} /></div>
                  <div className="mt-8 font-sora text-[26px] font-[600] tracking-[-0.02em] text-teal">{x.t}</div>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-steel">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 grid overflow-hidden rounded-2xl bg-teal text-white lg:grid-cols-[1.1fr_1fr]">
            <div className="relative min-h-[280px]">
              <img src="/media/government.jpg" alt="Two men walking towards a newly completed public school, seen from behind at a distance (illustrative)" className="absolute inset-0 h-full w-full object-cover" />
              <span className="kicker absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-deep/80 px-4 py-2 backdrop-blur"><HardHat size={14} className="text-lime" />Handover walk-through</span>
            </div>
            <div className="p-[clamp(24px,3.4vw,48px)]">
              <h3 className="font-sora text-[clamp(24px,2.4vw,34px)] font-[600] leading-tight tracking-[-0.02em]">The details procurement teams check</h3>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {CHECKS.map((c) => (
                  <div key={c.t} className="border-t border-[#1d5e61] pt-5">
                    <c.i size={22} strokeWidth={1.7} className="text-lime" />
                    <div className="mt-4 font-[600]">{c.t}</div>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-[#b8cfcc]">{c.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
