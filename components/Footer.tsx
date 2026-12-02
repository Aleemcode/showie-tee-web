'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SITE } from '@/lib/brand';
import { SERVICES } from './Services';

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['30%', '0%']);
  return (
    <footer ref={ref} className="overflow-hidden bg-deep text-white">
      <div className="wrap grid gap-10 pt-20 md:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <img src="/brand/reversed.svg" alt="Showie-Tee" className="h-9 w-auto" />
          <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed text-[#9fb9b6]">Building, civil works, interiors and facility management for private clients and federal, state and local government.</p>
        </div>
        <FootCol title="Company" items={[['Services', '#services'], ['Government', '#government'], ['Our work', '#work'], ['How we work', '#process'], ['FAQ', '#faq']]} />
        <FootCol title="Services" items={SERVICES.map((s) => [s.t, '#services'])} />
        <div>
          <div className="kicker text-[#7fa5a1]">Contact</div>
          <div className="mt-4 space-y-2 text-[15px] text-[#d7e6e3]">
            <div>{SITE.address}</div>
            <div className="text-[#9fb9b6]">RC {SITE.rc}</div>
            <a className="block" href={`tel:${SITE.tel}`}>{SITE.phone}</a>
            <a className="block" href={`mailto:${SITE.email}`}>{SITE.email.split('@')[0]}<wbr />@{SITE.email.split('@')[1]}</a>
            <a className="block text-lime" href="#quote">Request a quote →</a>
          </div>
        </div>
      </div>
      <motion.div style={{ y }} className="wrap">
        <div className="display mt-16 whitespace-nowrap text-[clamp(64px,15.5vw,236px)] leading-[0.85] pb-[0.18em] text-white">Built right<span className="text-lime">.</span></div>
      </motion.div>
      <div className="wrap kicker flex flex-wrap justify-between gap-4 border-t border-[#123f41] py-6 text-[#7fa5a1]">
        <span>© {new Date().getFullYear()} {SITE.legal}. RC {SITE.rc}. Registered in Nigeria.</span>
        <span>Built right. Delivered ready.</span>
      </div>
    </footer>
  );
}
function FootCol({ title, items }: { title: string; items: string[][] }) {
  return (
    <div>
      <div className="kicker text-[#7fa5a1]">{title}</div>
      <ul className="mt-4 space-y-2 text-[15px] text-[#d7e6e3]">{items.map(([l, h]) => (<li key={l}><a className="ulink" href={h}>{l}</a></li>))}</ul>
    </div>
  );
}
