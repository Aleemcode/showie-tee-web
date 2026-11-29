'use client';
import { Reveal } from '../Reveal';

const FACTS = [
  { v: '6', l: 'Services under one contract' },
  { v: '3', l: 'Tiers of government served' },
  { v: '1', l: 'Named project lead, start to finish' },
  { v: '24h', l: 'To reply with a budget range' },
];

export default function IntroB() {
  return (
    <section className="border-t border-stone py-[clamp(72px,9vw,140px)]">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <Reveal><span className="kicker flex items-center gap-2 text-steel"><span className="h-2 w-2 rounded-full bg-lime" />About Showie-Tee</span></Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[1050px] font-sora text-[clamp(26px,3.3vw,50px)] font-[600] leading-[1.12] tracking-[-0.025em] text-teal">
              We plan, build and look after buildings and infrastructure <span className="text-[#93a39f]">for families, businesses and government, as one team that answers for the whole job.</span>
            </p>
          </Reveal>
        </div>
        <div className="mt-[clamp(48px,6vw,96px)] grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {FACTS.map((f, k) => (
            <Reveal key={f.l} delay={k * 0.08}>
              <div className={`pr-6 ${k ? 'lg:border-l lg:border-stone lg:pl-8' : ''}`}>
                <div className="font-sora text-[clamp(48px,5.4vw,84px)] font-[600] leading-none tracking-[-0.045em] text-teal">{f.v}</div>
                <div className="mt-3 max-w-[200px] text-[15px] leading-snug text-steel">{f.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
