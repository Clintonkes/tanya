import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, CircleDot, Clock, Flower2, Leaf, Minus, Plus, Scissors, ShieldCheck, Sprout, Star, TreeDeciduous } from 'lucide-react';
import { site } from '@/config/site';
import { useReveal } from '@/lib/hooks';

const ICONS = { Scissors, Sprout, CircleDot, TreeDeciduous, Flower2, Leaf };

/** Resolves a service icon name from src/data/services.js. */
export function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const Icon = ICONS[name] || Leaf;
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}

/** Wraps children in an element that fades up when scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={delay ? { '--d': `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

/** Inline marker for content the owner must confirm or replace. */
export function Placeholder({ children = 'Placeholder', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 border border-dashed border-current px-1.5 py-0.5 align-middle text-[0.62rem] font-semibold uppercase tracking-[0.12em] opacity-80 ${className}`}
      title="Placeholder: the business owner must confirm or replace this"
    >
      {children}
    </span>
  );
}

/** Section heading in the split-editorial pattern: tag above, title, optional lede. */
export function SectionHead({ tag, title, lede, className = '', titleClass = 'text-huge', id, dark = false }) {
  return (
    <div className={className}>
      {tag && <p className="tag">{tag}</p>}
      <h2 id={id} className={`mt-4 ${titleClass}`}>{title}</h2>
      {lede && <p className={`mt-5 max-w-xl text-[1.1rem] ${dark ? 'text-caliche' : 'text-sage'}`}>{lede}</p>}
    </div>
  );
}

/** Swath divider: a band of mow stripes between sections. */
export function Swath({ className = '' }) {
  return <div aria-hidden="true" className={`swath-rule ${className}`} />;
}

/**
 * Interior page header. Ink panel with the swath texture and a diagonal
 * bottom edge, title left and supporting content right (split layout).
 */
export function PageHero({ tag, title, lede, aside, crumbs }) {
  return (
    <header className="on-ink relative -mt-[var(--header-h)] overflow-hidden bg-ink pb-24 pt-[calc(var(--header-h)+4.5rem)] text-bone cut-diag sm:pb-28 lg:pb-32">
      <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="frame relative grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-6 text-[0.85rem] text-caliche">
              <ol className="flex flex-wrap items-center gap-2">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    {c.href ? (
                      <Link to={c.href} className="underline decoration-rule-dark underline-offset-4 hover:text-bone hover:decoration-ember">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-bone">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {tag && <p className="tag">{tag}</p>}
          <h1 className="mt-5 text-mega font-extrabold">{title}</h1>
        </div>
        {(lede || aside) && (
          <div className="lg:col-span-4 lg:pb-3">
            {lede && <p className="text-[1.12rem] leading-relaxed text-caliche">{lede}</p>}
            {aside}
          </div>
        )}
      </div>
    </header>
  );
}

const TRUST_ICONS = { insured: ShieldCheck, guarantee: BadgeCheck, years: Clock, stars: Star };

/** Trust signals from site.trust, each marked as a placeholder until confirmed. */
export function TrustBar({ tone = 'bone' }) {
  const dark = tone === 'ink';
  return (
    <ul className={`grid grid-cols-1 gap-px xs:grid-cols-2 lg:grid-cols-4 ${dark ? 'bg-rule-dark text-bone' : 'bg-rule text-ink'}`}>
      {site.trust.map((t) => {
        const Icon = TRUST_ICONS[t.key];
        return (
          <li key={t.key} className={`flex items-start gap-3 p-5 sm:p-6 ${dark ? 'bg-ink' : 'bg-bone'}`}>
            <Icon className={`mt-0.5 h-6 w-6 shrink-0 ${dark ? 'text-ember' : 'text-ember-ink'}`} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p className="font-display text-[1.06rem] font-semibold leading-tight">{t.label}</p>
              <p className={`mt-1 text-[0.82rem] ${dark ? 'text-caliche' : 'text-sage'}`}>
                {t.detail} {t.placeholder && <Placeholder className="ml-1">Placeholder</Placeholder>}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Closing call to action used at the foot of pages (copy varies per page). */
export function CtaBand({ title, text, primary = { label: 'Get a free quote', href: '/quote' }, secondary = true }) {
  return (
    <section aria-label="Get started" className="frame py-20 sm:py-24">
      <Reveal className="on-ink ticket-lg relative overflow-hidden bg-ink text-bone">
        <div className="swath-ember absolute inset-y-0 right-0 hidden w-[22%] lg:block" aria-hidden="true" />
        <div className="relative grid gap-8 p-8 sm:p-12 lg:w-[78%] lg:grid-cols-[1.4fr_1fr] lg:items-end lg:p-16">
          <div>
            <p className="tag">Next step</p>
            <h2 className="mt-4 text-big font-extrabold">{title}</h2>
            {text && <p className="mt-4 max-w-lg text-caliche">{text}</p>}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
            <Link to={primary.href} className="btn btn-ember">
              {primary.label} <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            {secondary && (
              <a href={site.phoneHref} className="btn btn-line">
                Call {site.phoneDisplay}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Accessible accordion item (button + region). */
export function AccordionItem({ q, a, defaultOpen = false, headingLevel = 3 }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const H = `h${headingLevel}`;
  return (
    <div className="border-b border-rule">
      <H className="font-sans text-base font-normal">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="group flex w-full items-start justify-between gap-6 py-5 text-left"
        >
          <span className="font-display text-[1.18rem] font-semibold leading-snug group-hover:text-ember-ink">{q}</span>
          <span className={`ticket-sm mt-0.5 grid h-8 w-8 shrink-0 place-items-center transition-colors ${open ? 'bg-ember text-ink' : 'bg-caliche text-ink'}`} aria-hidden="true">
            {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </span>
        </button>
      </H>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} hidden={!open} className="pb-6 pr-12 text-sage">
        <p className="max-w-prose text-[1.02rem] leading-relaxed text-ink/85">{a}</p>
      </div>
    </div>
  );
}

/** Small loading indicator used on buttons and the route fallback. */
export function Spinner({ label = 'Loading' }) {
  return (
    <span role="status" className="inline-flex items-center">
      <span className="tm-loader !h-2 !w-10" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
