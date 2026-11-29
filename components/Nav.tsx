'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { SITE } from '@/lib/brand';

const LINKS = [
  { href: '/#services', label: 'Services' },
  { href: '/#government', label: 'Government' },
  { href: '/#work', label: 'Work' },
  { href: '/#process', label: 'How we work' },
  { href: '/#faq', label: 'FAQ' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-conc/95 backdrop-blur border-b border-stone' : 'bg-transparent'}`}>
      <div className="wrap flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label="Showie-Tee home" className="shrink-0">
          <img src="/brand/primary.svg" alt="Showie-Tee Global Services Limited" className="h-[30px] w-auto" />
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-[14.5px] text-char">
          {LINKS.map((l) => (<a key={l.href} href={l.href.replace('/', '')} className="ulink">{l.label}</a>))}
        </nav>
        <div className="hidden md:flex items-center gap-5">
          <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-[14px] text-char"><Phone size={15} className="text-teal" />{SITE.phone}</a>
          <a href="#quote" className="btn btn-lime !py-[10px]">Request a quote <span className="ico !w-6 !h-6"><ArrowUpRight size={14} /></span></a>
        </div>
        <button className="md:hidden p-2 -mr-2" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-stone bg-conc">
          <div className="wrap flex flex-col py-4">
            {LINKS.map((l) => (<a key={l.href} href={l.href.replace('/', '')} onClick={() => setOpen(false)} className="py-3 text-lg font-[600] font-sora text-teal border-b border-stone">{l.label}</a>))}
            <a href="#quote" onClick={() => setOpen(false)} className="btn btn-lime mt-5 justify-between">Request a quote <span className="ico"><ArrowUpRight size={16} /></span></a>
          </div>
        </div>
      )}
    </header>
  );
}
