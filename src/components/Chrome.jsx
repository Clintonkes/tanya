import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useStoredState } from '@/lib/hooks';

/** Scrolls to top (or to a hash target) on route change, and moves focus to main. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}

/** Thumb-reach call button on small screens. */
export function MobileCallButton() {
  return (
    <a
      href={site.phoneHref}
      className="btn btn-ember fixed bottom-4 left-4 z-40 !min-h-[3.4rem] shadow-[0_14px_30px_-12px_rgba(19,32,26,0.7)] md:hidden"
      aria-label={`Call Tanya M at ${site.phoneDisplay}`}
    >
      <Phone aria-hidden="true" /> Call now
    </a>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`ticket-sm fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center bg-ink text-bone transition-all duration-300 hover:bg-moss md:bottom-8 md:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

/** Cookie notice. The site sets no tracking cookies; this records the visitor's choice only. */
export function CookieBanner() {
  const [choice, setChoice] = useStoredState('tm-cookies-v1', null);
  if (choice) return null;
  return (
    <section
      aria-label="Cookie notice"
      className="on-ink ticket fixed inset-x-3 bottom-20 z-50 max-w-xl animate-enter bg-ink text-bone shadow-2xl sm:bottom-6 sm:left-6 sm:right-auto md:bottom-6"
    >
      <div className="swath-ember h-1.5" aria-hidden="true" />
      <div className="p-6">
        <p className="font-display text-lg font-semibold">A quick word on cookies</p>
        <p className="mt-2 text-[0.94rem] text-caliche">
          We only use your browser’s storage to remember small choices, like dismissing this note. No ad trackers, no data sold. Details in our{' '}
          <Link to="/privacy" className="link">privacy policy</Link>.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={() => setChoice('accepted')} className="btn btn-ember btn-sm">Accept</button>
          <button type="button" onClick={() => setChoice('essential')} className="btn btn-line btn-sm">Essential only</button>
        </div>
      </div>
    </section>
  );
}
