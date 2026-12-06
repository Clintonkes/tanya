import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Facebook, Instagram, Mail, MapPin, MessagesSquare, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { services } from '@/data/services';
import Logo, { Mark } from './Logo';
import { Placeholder } from './ui';

const SOCIAL_ICONS = { Facebook, Instagram, Nextdoor: MessagesSquare };

export default function Footer() {
  const a = site.address;
  const year = new Date().getFullYear();
  return (
    <footer className="on-ink relative overflow-hidden bg-ink pb-24 text-bone md:pb-0">
      <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Lead-in: big statement and the two ways to start. */}
      <div className="frame relative grid gap-10 border-b border-rule-dark py-16 lg:grid-cols-12 lg:items-end lg:py-20">
        <div className="lg:col-span-8">
          <p className="tag">Northwest Fort Worth lawn care</p>
          <p className="mt-5 font-display text-huge font-extrabold">
            Your lawn, on a <span className="text-ember">schedule</span> you never have to think about.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
          <Link to="/quote" className="btn btn-ember w-full sm:w-auto">
            Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
          <a href={site.phoneHref} className="btn btn-line w-full sm:w-auto">
            <Phone aria-hidden="true" /> {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="frame relative grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand + address */}
        <div className="lg:col-span-4">
          <Link to="/" aria-label={`${site.name}, home`} className="inline-block">
            <Logo onInk />
          </Link>
          <p className="mt-5 max-w-sm text-[0.95rem] text-caliche">{site.promise}</p>
          <address className="mt-6 grid gap-3 text-[0.95rem] not-italic">
            <a href={site.phoneHref} className="flex items-center gap-3 hover:text-ember">
              <Phone className="h-4 w-4 text-ember" aria-hidden="true" /> {site.phoneDisplay}
            </a>
            <a href={site.emailHref} className="flex items-center gap-3 break-all hover:text-ember">
              <Mail className="h-4 w-4 shrink-0 text-ember" aria-hidden="true" /> {site.email}
            </a>
            <span className="flex items-start gap-3 text-caliche">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
              <span>
                {a.street}
                <br />
                {a.city}, {a.region} {a.postal}
              </span>
            </span>
          </address>
        </div>

        {/* Sitemap */}
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:col-span-2 sm:grid-cols-3 lg:col-span-5">
          {site.footerNav.map((col) => (
            <div key={col.heading}>
              <h2 className="text-[0.74rem] font-semibold uppercase tracking-tag text-caliche">{col.heading}</h2>
              <ul className="mt-4 grid gap-2.5 text-[0.95rem]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="hover:text-ember">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-3">
            <h2 className="text-[0.74rem] font-semibold uppercase tracking-tag text-caliche">Services</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="hover:text-ember">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Hours + socials */}
        <div className="lg:col-span-3">
          <div className="ticket bg-moss p-6">
            <h2 className="flex items-center justify-between text-[0.74rem] font-semibold uppercase tracking-tag text-caliche">
              Office hours <Placeholder>Confirm</Placeholder>
            </h2>
            <dl className="mt-4 grid gap-2 text-[0.92rem]">
              {site.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-4">
                  <dt className="text-caliche">{h.short}</dt>
                  <dd className="font-semibold">{h.value}</dd>
                </div>
              ))}
            </dl>
            <div className="perf my-5" aria-hidden="true" />
            <h2 className="text-[0.74rem] font-semibold uppercase tracking-tag text-caliche">Follow along</h2>
            <ul className="mt-3 flex gap-2">
              {site.socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.label] || ArrowUpRight;
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ticket-sm grid h-11 w-11 place-items-center bg-ink text-bone hover:bg-ember hover:text-ink"
                      aria-label={`${site.shortName} on ${s.label} (opens in a new tab)`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
            {site.socials.some((s) => s.placeholder) && <p className="mt-3 text-[0.75rem] text-caliche">Profile links are placeholders until accounts are confirmed.</p>}
          </div>
        </div>
      </div>

      <div className="relative border-t border-rule-dark">
        <div className="frame flex flex-col gap-4 py-6 text-[0.84rem] text-caliche sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3">
            <Mark className="h-6 w-6" />© {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link to="/privacy" className="hover:text-bone">Privacy</Link></li>
            <li><Link to="/terms" className="hover:text-bone">Terms</Link></li>
            <li><Link to="/faq" className="hover:text-bone">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-bone">Contact</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
