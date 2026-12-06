import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { useOpenNow, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

function AnnouncementBar() {
  const [dismissed, setDismissed] = useStoredState('tm-announce-v1', false);
  if (dismissed) return null;
  const a = site.announcement;
  return (
    <div className="on-ink relative z-[51] bg-ink-2 text-bone">
      <div className="frame flex min-h-[44px] items-center gap-3 py-2 pr-12 text-[0.86rem] sm:justify-center sm:text-center">
        <span className="swath-ember hidden h-3 w-8 shrink-0 sm:block" aria-hidden="true" />
        <p>
          {a.text}{' '}
          <Link to={a.href} className="whitespace-nowrap font-semibold text-ember underline decoration-1 underline-offset-4 hover:text-bone">
            {a.linkLabel} →
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-caliche hover:text-bone"
        aria-label="Dismiss announcement"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function OpenStatus({ onInk = false }) {
  const { open } = useOpenNow(site.hours, site.timeZone);
  return (
    <span className={`inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] ${onInk ? 'text-caliche' : 'text-sage'}`}>
      <span className={`h-2 w-2 ${open ? 'bg-ember' : 'bg-sage/50'}`} aria-hidden="true" />
      {open ? 'Open now' : 'Closed now'}
    </span>
  );
}

const linkCls = ({ isActive }) =>
  `relative px-3 py-2 text-[0.93rem] font-medium transition-colors hover:text-ember-ink after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[3px] after:origin-left after:bg-ember after:transition-transform ${
    isActive ? 'text-ink after:scale-x-100' : 'text-ink/80 after:scale-x-0 hover:after:scale-x-100'
  }`;

/**
 * Floating ticket-cut bar: logo, links and quote CTA. Below xl the links move
 * into a slide-in drawer from the right.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const drawerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Drawer: lock scroll, trap focus, close on Escape, restore focus.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const toggle = toggleRef.current;
    const focusables = () => [...drawerRef.current.querySelectorAll('a[href], button')];
    drawerRef.current.querySelector('button')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const els = focusables();
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="btn btn-ember sr-only z-[100] focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <AnnouncementBar />
      <header className="pointer-events-none sticky top-0 z-50 h-[var(--header-h)] px-2 pt-2.5 sm:px-4 sm:pt-3">
        <div
          className={`pointer-events-auto mx-auto max-w-[86rem] transition-[filter] duration-300 ${
            scrolled ? 'drop-shadow-[0_14px_24px_rgba(19,32,26,0.22)]' : 'drop-shadow-[0_6px_14px_rgba(19,32,26,0.12)]'
          }`}
        >
          <div className="ticket flex h-[60px] items-center gap-2 bg-paper/95 pl-4 pr-2 backdrop-blur sm:pl-5 xl:gap-4">
            <Link to="/" className="shrink-0" aria-label={`${site.name}, home`}>
              <Logo compact />
            </Link>

            <nav aria-label="Primary" className="ml-auto hidden xl:block">
              <ul className="flex items-center">
                {site.nav.map((n) => (
                  <li key={n.href}>
                    <NavLink to={n.href} className={linkCls}>
                      {n.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto flex items-center gap-2 xl:ml-2">
              <a href={site.phoneHref} className="mr-1 hidden flex-col items-end leading-tight 2xl:flex" aria-label={`Call ${site.phoneDisplay}`}>
                <OpenStatus />
                <span className="text-[0.95rem] font-semibold hover:text-ember-ink">{site.phoneDisplay}</span>
              </a>
              <Link to="/contact" className="btn btn-line btn-sm hidden lg:inline-flex">
                Contact
              </Link>
              <Link to="/quote" className="btn btn-ember btn-sm hidden sm:inline-flex">
                Get a quote <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls="site-drawer"
                className="btn btn-ink btn-sm !px-3.5 xl:hidden"
              >
                <Menu aria-hidden="true" />
                <span className="hidden xs:inline">Menu</span>
                <span className="sr-only xs:hidden">Open menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[70]" role="presentation">
          <button type="button" tabIndex={-1} aria-hidden="true" className="absolute inset-0 animate-fade bg-ink/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div
            id="site-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="on-ink absolute inset-y-0 right-0 flex w-full max-w-md animate-[enter_0.4s_cubic-bezier(0.2,0.8,0.2,1)_both] flex-col overflow-y-auto bg-ink text-bone"
          >
            <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative flex items-center justify-between px-6 py-5">
              <Logo onInk compact />
              <button type="button" onClick={() => setOpen(false)} className="btn btn-bone btn-sm !px-3.5">
                <X aria-hidden="true" /> Close
              </button>
            </div>
            <div className="swath-ember relative h-1.5" aria-hidden="true" />
            <nav aria-label="Main" className="relative px-6 pt-6">
              <ul>
                {[{ label: 'Home', href: '/', note: 'Start here' }, ...site.nav, { label: 'FAQ', href: '/faq', note: 'Straight answers' }].map((n, i) => (
                  <li key={n.href} className="border-b border-rule-dark">
                    <NavLink
                      to={n.href}
                      end={n.href === '/'}
                      className={({ isActive }) => `group flex items-baseline gap-4 py-3.5 ${isActive ? 'text-ember' : 'hover:text-ember'}`}
                    >
                      <span className="w-6 text-[0.75rem] font-semibold tabular-nums text-caliche">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-[1.65rem] font-bold leading-none">{n.label}</span>
                      <span className="ml-auto hidden text-right text-[0.8rem] text-caliche sm:inline">{n.note}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="relative mt-8 px-6">
              <p className="tag">Services</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="ticket-sm inline-block bg-moss px-3.5 py-2 text-[0.88rem] hover:bg-ember hover:text-ink">
                      {s.short}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mt-auto grid gap-3 px-6 pb-8 pt-10">
              <OpenStatus onInk />
              <a href={site.phoneHref} className="flex items-center gap-3 font-display text-[1.6rem] font-bold hover:text-ember">
                <Phone className="h-5 w-5 text-ember" aria-hidden="true" /> {site.phoneDisplay}
              </a>
              <a href={site.emailHref} className="flex items-center gap-3 text-caliche hover:text-bone">
                <Mail className="h-4 w-4 text-ember" aria-hidden="true" /> {site.email}
              </a>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link to="/quote" className="btn btn-ember">Get a quote</Link>
                <Link to="/contact" className="btn btn-line">Contact</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
