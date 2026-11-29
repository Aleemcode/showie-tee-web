import Hero from '@/components/Hero';
import FilmReveal from '@/components/FilmReveal';
import Services from '@/components/Services';
import Government from '@/components/Government';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Quote from '@/components/Quote';
import Faq from '@/components/Faq';

export default function Home() {
  return (
    <>
      <Hero />
      <FilmReveal />
      <Services />
      <Government />
      <Work />
      <Process />
      <Quote />
      <Faq />
    </>
  );
}
