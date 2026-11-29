import type { Metadata } from 'next';
import HeroB from '@/components/b/HeroB';
import IntroB from '@/components/b/IntroB';
import ServicesB from '@/components/b/ServicesB';
import GovB from '@/components/b/GovB';
import ProcessB from '@/components/b/ProcessB';
import HScroll from '@/components/HScroll';
import { ITEMS, CATS } from '@/lib/work';
import Quote from '@/components/Quote';
import Faq from '@/components/Faq';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = { title: 'Showie-Tee | Option B' };

export default function OptionB() {
  return (
    <>
      <HeroB />
      <IntroB />
      <ServicesB />
      <GovB />
      <section id="work" className="overflow-x-clip bg-white py-[clamp(72px,9vw,140px)]">
        <div className="wrap mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal><h2 className="display text-[clamp(38px,5vw,80px)] text-teal">The work we do.<br /><span className="text-steel">Every sector.</span></h2></Reveal>
          <Reveal delay={0.1}><p className="max-w-[420px] text-[16.5px] leading-relaxed text-steel">Residential, commercial, civil and public work, delivered by the same people you meet on day one.</p></Reveal>
        </div>
        <HScroll items={ITEMS} cats={CATS} theme="light" note="Images are illustrative. Our project gallery is coming soon." />
      </section>
      <ProcessB />
      <Faq num="" />
      <Quote num="" />
    </>
  );
}
