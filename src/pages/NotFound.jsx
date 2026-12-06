import { Link } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';
import Seo from '@/components/Seo';
import { site } from '@/config/site';

const LINKS = [
  { label: 'Services', href: '/services', text: 'Six ways we look after a lawn' },
  { label: 'Get a quote', href: '/quote', text: 'Written quote within one business day' },
  { label: 'Service areas', href: '/service-areas', text: 'Check your ZIP code' },
  { label: 'Field notes', href: '/blog', text: 'Lawn advice for North Texas' },
];

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page could not be found on the Tanya M LLC website." noindex />
      <section aria-labelledby="nf-title" className="on-ink relative -mt-[var(--header-h)] overflow-hidden bg-ink pt-[var(--header-h)] text-bone">
        <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="frame relative grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="tag">Error 404</p>
            <h1 id="nf-title" className="mt-6 text-mega font-extrabold">
              This patch isn’t on <span className="text-ember">our route.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[1.1rem] text-caliche">
              The page you were looking for has moved, or never existed. Everything else is freshly cut and ready. Try one of these, or head back home.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/" className="btn btn-ember">
                <Home aria-hidden="true" /> Back to home
              </Link>
              <a href={site.phoneHref} className="btn btn-line">Call {site.phoneDisplay}</a>
            </div>
          </div>
          {/* The missed stripe: a lawn of mow lines with one left uncut. */}
          <div aria-hidden="true" className="ticket-lg relative hidden aspect-square overflow-hidden lg:col-span-5 lg:block">
            <div className="absolute inset-0 grid grid-cols-9">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className={i === 5 ? 'bg-[repeating-linear-gradient(-55deg,#F26A2E_0_3px,transparent_3px_10px)]' : i % 2 ? 'bg-moss' : 'bg-ink-2'} />
              ))}
            </div>
            <span className="absolute inset-x-0 bottom-6 text-center font-display text-[7rem] font-extrabold leading-none text-bone/90">404</span>
          </div>
        </div>
      </section>
      <nav aria-label="Popular pages" className="frame py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link to={l.href} className="ticket group flex h-full flex-col bg-paper p-6 hover:bg-caliche/60">
                <span className="font-display text-[1.3rem] font-bold">{l.label}</span>
                <span className="mt-1 text-[0.94rem] text-sage">{l.text}</span>
                <ArrowRight className="mt-6 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
