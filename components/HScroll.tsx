'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'motion/react';
import { ArrowLeft, ArrowRight, MousePointer2, Hand } from 'lucide-react';

const NAV_H = 68;

export type HItem = { c: string; t: string; m: string; img: string };

/** Desktop with a mouse: the gallery pins and moves sideways as you scroll down. Touch: native swipe. */
function useDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const touch = window.matchMedia('(pointer: coarse)');
    const on = () => setD(mq.matches && !touch.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return d;
}

type Lenisish = { scrollTo: (y: number, o?: { immediate?: boolean; duration?: number }) => void };
function scrollWin(y: number, immediate = false) {
  const l = (window as unknown as { __lenis?: Lenisish }).__lenis;
  if (l) l.scrollTo(y, { immediate, duration: 1.1 });
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
}

export default function HScroll({ items, cats, theme = 'dark', note, head }: { items: HItem[]; cats: string[]; theme?: 'dark' | 'light'; note?: string; head?: React.ReactNode }) {
  const desktop = useDesktop();
  const [cat, setCat] = useState('All');
  const list = items.filter((i) => cat === 'All' || i.c === cat);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const headRef = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(NAV_H);
  const x = useMotionValue(0);
  const [prog, setProg] = useState(0);
  const dark = theme === 'dark';

  // Measure how far the row has to travel, and where the gallery should pin.
  // The pinned area is only as tall as its content, so no spare screen height opens up above the filters.
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const measure = () => {
      setDist(desktop ? Math.max(0, t.scrollWidth - window.innerWidth) : 0);
      if (!desktop || !stage.current) return;
      const vh = window.innerHeight;
      const headH = headRef.current?.offsetHeight ?? 0;
      const h = stage.current.offsetHeight - headH;
      const spare = vh - NAV_H - headH - h;
      // Tall screens keep the whole heading in view while pinned; shorter ones tuck it fully behind the nav.
      setTop(spare >= 48 ? NAV_H + spare / 2 : Math.max(NAV_H + 8, Math.min(NAV_H + 32, vh - h - 16)) - headH);
    };
    measure();
    const ro = new ResizeObserver(measure);
    [t, stage.current, headRef.current].forEach((el) => el && ro.observe(el));
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [desktop, cat]);

  // page scroll drives the row sideways while pinned
  useEffect(() => {
    if (!desktop) return;
    const update = () => {
      if (!pin.current) return;
      const travelled = Math.min(dist, Math.max(0, top - pin.current.getBoundingClientRect().top));
      x.set(-travelled);
      setProg(dist ? travelled / dist : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [desktop, dist, top, x]);

  const step = () => {
    const card = track.current?.querySelector('article') as HTMLElement | null;
    return card ? card.offsetWidth + 20 : 400;
  };
  // page position at which the gallery starts to pin
  const pinTop = () => (pin.current ? pin.current.getBoundingClientRect().top + window.scrollY - top : 0);

  const nudge = (dir: number) => {
    if (desktop) {
      const cur = prog * dist;
      const s = step();
      const target = Math.min(dist, Math.max(0, Math.round(cur / s + dir) * s));
      scrollWin(pinTop() + target);
    } else {
      track.current?.scrollBy({ left: dir * step(), behavior: 'smooth' });
    }
  };

  const choose = (c: string) => {
    setCat(c);
    if (desktop) { if (window.scrollY > pinTop()) scrollWin(pinTop()); }
    else track.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  // mouse drag on desktop moves the row (by moving the page underneath it)
  const drag = useRef<{ x: number; y: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    if (!desktop || e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, y: window.scrollY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    scrollWin(drag.current.y - (e.clientX - drag.current.x) * 1.2, true);
  };
  const onUp = () => { drag.current = null; };

  const onNativeScroll = () => {
    const t = track.current;
    if (t && !desktop) setProg(t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth));
  };

  const atStart = prog < 0.01;
  const atEnd = prog > 0.99 || (desktop && dist === 0);
  const cur = Math.min(list.length, Math.round(prog * (list.length - 1)) + 1);

  const c = dark
    ? { pillOn: 'bg-lime text-teal', pill: 'border border-[#2f3b39] text-[#d5dedc] hover:border-lime', arrow: 'border-[#3a4745] text-white hover:bg-lime hover:text-teal hover:border-lime', bar: 'bg-[#2a3533]', meta: 'text-[#8fa19e]', title: 'text-white' }
    : { pillOn: 'bg-teal text-white', pill: 'border border-stone text-char hover:border-teal', arrow: 'border-stone text-teal hover:bg-teal hover:text-lime hover:border-teal', bar: 'bg-stone', meta: 'text-steel', title: 'text-teal' };

  const controls = (
    <div className="wrap flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap gap-2">
        {cats.map((k) => (
          <button key={k} onClick={() => choose(k)} className={`rounded-full px-4 py-2 text-[14px] transition-colors ${k === cat ? c.pillOn : c.pill}`}>{k}</button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className={`kicker hidden sm:block ${c.meta}`}>{String(cur).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span>
        <button onClick={() => nudge(-1)} disabled={atStart} aria-label="Previous projects" className={`grid h-12 w-12 place-items-center rounded-full border transition-colors disabled:opacity-30 disabled:pointer-events-none ${c.arrow}`}><ArrowLeft size={19} /></button>
        <button onClick={() => nudge(1)} disabled={atEnd} aria-label="Next projects" className={`grid h-12 w-12 place-items-center rounded-full border transition-colors disabled:opacity-30 disabled:pointer-events-none ${c.arrow}`}><ArrowRight size={19} /></button>
      </div>
    </div>
  );

  const cards = list.map((it, k) => (
    <motion.article key={`${cat}-${it.t}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: k * 0.04 }} className={`group shrink-0 snap-start ${desktop ? 'w-[min(32vw,440px)]' : 'w-[min(80vw,420px)]'}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
        <img src={it.img} alt={it.t} draggable={false} className="h-full w-full select-none object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
        <span className="kicker absolute left-4 top-4 rounded-full bg-deep/80 px-3 py-1.5 text-white backdrop-blur">{it.c}</span>
      </div>
      <div className={`kicker mt-4 flex justify-between ${c.meta}`}><span>{String(k + 1).padStart(2, '0')}</span><span>{it.m}</span></div>
      <h3 className={`mt-2 font-sora text-[22px] font-[600] tracking-[-0.02em] ${c.title}`}>{it.t}</h3>
    </motion.article>
  ));

  const progress = (
    <div className="wrap flex items-center gap-6">
      <div className={`h-[3px] flex-1 overflow-hidden rounded-full ${c.bar}`}><div className="h-full rounded-full bg-lime" style={{ width: `${Math.max(6, prog * 100)}%` }} /></div>
      <span className={`kicker flex items-center gap-2 ${c.meta}`}>
        {desktop ? <><MousePointer2 size={13} />Keep scrolling, drag, or use the arrows</> : <><Hand size={13} />Swipe to see more</>}
      </span>
    </div>
  );

  const heading = head && <div ref={headRef} className={`wrap pb-12 ${desktop ? '-mb-8' : ''}`}>{head}</div>;

  if (desktop) {
    return (
      <div ref={pin} className="relative">
        <div ref={stage} className="sticky flex flex-col gap-8 overflow-x-clip" style={{ top }}>
          {heading}
          {controls}
          <motion.div ref={track} style={{ x }} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
            className="flex w-max cursor-grab gap-5 pl-[max(16px,calc((100vw-1440px)/2+48px))] pr-[max(16px,calc((100vw-1440px)/2+48px))] active:cursor-grabbing">
            {cards}
          </motion.div>
          {progress}
          {note && <div className={`wrap -mt-4 text-[13px] ${c.meta}`}>{note}</div>}
        </div>
        <div aria-hidden style={{ height: dist }} />
      </div>
    );
  }
  return (
    <>
      {heading}
      <div className="space-y-8">
        {controls}
        <div ref={track} onScroll={onNativeScroll} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-2 [-webkit-overflow-scrolling:touch]">
          {cards}
          <div className="w-1 shrink-0" />
        </div>
        {progress}
        {note && <div className={`wrap -mt-4 text-[13px] ${c.meta}`}>{note}</div>}
      </div>
    </>
  );
}
