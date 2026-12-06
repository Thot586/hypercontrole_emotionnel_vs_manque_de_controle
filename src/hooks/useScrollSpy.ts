import { useEffect, useState } from 'react';

export type Spy = { volet: string | null; sub: string | null; progress: number };

/**
 * Suit la lecture : le volet et la partie en cours, la progression dans la page.
 * Les volets portent data-spy="volet", les parties data-spy="sub".
 */
export function useScrollSpy(): Spy {
  const [spy, setSpy] = useState<Spy>({ volet: null, sub: null, progress: 0 });

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const nav = document.querySelector('.nav') as HTMLElement | null;
      const line = (nav?.offsetHeight ?? 112) + window.innerHeight * 0.18;
      let volet: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>('[data-spy="volet"]').forEach((el) => {
        if (el.getBoundingClientRect().top <= line) volet = el;
      });
      let sub: string | null = null;
      if (volet) {
        (volet as HTMLElement).querySelectorAll<HTMLElement>('[data-spy="sub"]').forEach((el) => {
          if (el.getBoundingClientRect().top <= line) sub = el.id;
        });
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const v = volet ? (volet as HTMLElement).id : null;
      setSpy((s) => (s.volet === v && s.sub === sub && Math.abs(s.progress - progress) < 0.002 ? s : { volet: v, sub, progress }));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return spy;
}
