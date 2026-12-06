import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarClock, Check, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaBand, PageHero, Reveal, ServiceIcon } from '@/components/ui';
import { site } from '@/config/site';
import { getService, services } from '@/data/services';
import { absoluteUrl } from '@/lib/paths';
import { absoluteImage } from '@/lib/img';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = getService(slug);
  if (!s) return <NotFound />;

  const idx = services.indexOf(s);
  const prev = services[(idx - 1 + services.length) % services.length];
  const next = services[(idx + 1) % services.length];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.summary,
    serviceType: s.name,
    url: absoluteUrl(`/services/${s.slug}`),
    provider: { '@id': `${absoluteUrl('/')}#business` },
    areaServed: site.serviceArea.map((a) => `${a.name}, TX`),
  };

  return (
    <>
      <Seo title={`${s.name} in Fort Worth`} description={`${s.lede} ${s.cadence}.`} image={absoluteImage(s.image.src)} jsonLd={schema} />
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: s.name }]}
        tag={`Service ${s.no} of ${String(services.length).padStart(2, '0')}`}
        title={s.name}
        lede={s.lede}
      />

      {/* Split: photo + summary on the left, the service "ticket" on the right. */}
      <section className="frame -mt-16 grid gap-10 pb-20 sm:-mt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal className="ticket-lg relative aspect-[4/3] overflow-hidden shadow-xl">
            <Img src={s.image.src} alt={s.image.alt} priority sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full" />
          </Reveal>
          <p className="mt-10 font-display text-[1.45rem] font-medium leading-snug sm:text-[1.65rem]">{s.summary}</p>
        </div>

        <aside className="lg:col-span-5" aria-label="At a glance">
          <div className="ticket bg-paper p-7 sm:p-9 lg:sticky lg:top-28 lg:mt-24">
            <div className="flex items-center gap-3">
              <span className="ticket-sm grid h-12 w-12 place-items-center bg-ember text-ink">
                <ServiceIcon name={s.icon} />
              </span>
              <p className="text-[0.75rem] font-semibold uppercase tracking-tag text-sage">What’s included</p>
            </div>
            <ul className="mt-6 grid gap-3.5">
              {s.includes.map((item) => (
                <li key={item} className="flex gap-3 text-[0.98rem]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-ember-ink" strokeWidth={2.5} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="perf my-7" aria-hidden="true" />
            <p className="flex gap-3 text-[0.94rem]">
              <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-ember-ink" aria-hidden="true" />
              <span>
                <span className="block font-semibold">How often</span>
                <span className="text-sage">{s.cadence}</span>
              </span>
            </p>
            <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Link to={`/quote?service=${s.slug}`} className="btn btn-ember">
                Quote this service
              </Link>
              <a href={site.phoneHref} className="btn btn-line">
                <Phone aria-hidden="true" /> Call
              </a>
            </div>
          </div>
        </aside>
      </section>

      {/* How we do it: numbered detail blocks beside a second photo. */}
      <section aria-labelledby="how-title" className="on-ink relative overflow-hidden bg-ink py-20 text-bone sm:py-28">
        <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="frame relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="tag">How we do it</p>
            <h2 id="how-title" className="mt-4 text-huge font-extrabold">The details that make the difference.</h2>
            <div className="ticket relative mt-10 hidden aspect-[4/5] overflow-hidden lg:block">
              <Img src={s.detailImage.src} alt={s.detailImage.alt} sizes="40vw" className="h-full w-full" />
            </div>
          </div>
          <ol className="grid content-start gap-4 lg:col-span-6 lg:col-start-7">
            {s.details.map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 80} className="ticket bg-moss p-7 sm:p-9">
                <span className="font-display text-[0.95rem] font-bold text-ember">0{i + 1}</span>
                <h3 className="mt-3 text-[1.45rem] font-bold">{d.title}</h3>
                <p className="mt-3 text-caliche">{d.body}</p>
              </Reveal>
            ))}
            <li className="pt-6">
              <p className="text-[0.75rem] font-semibold uppercase tracking-tag text-caliche">A good fit for</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.goodFor.map((g) => (
                  <li key={g} className="ticket-sm bg-bone px-4 py-2 text-[0.92rem] text-ink">{g}</li>
                ))}
              </ul>
            </li>
          </ol>
        </div>
      </section>

      {/* Neighbouring services */}
      <nav aria-label="More services" className="frame grid gap-4 py-16 sm:grid-cols-2">
        <Link to={`/services/${prev.slug}`} className="ticket group flex items-center gap-5 bg-paper p-6 hover:bg-caliche/60">
          <ArrowLeft className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          <span>
            <span className="block text-[0.75rem] font-semibold uppercase tracking-tag text-sage">Previous</span>
            <span className="font-display text-[1.3rem] font-bold">{prev.name}</span>
          </span>
        </Link>
        <Link to={`/services/${next.slug}`} className="ticket group flex items-center justify-end gap-5 bg-paper p-6 text-right hover:bg-caliche/60">
          <span>
            <span className="block text-[0.75rem] font-semibold uppercase tracking-tag text-sage">Next</span>
            <span className="font-display text-[1.3rem] font-bold">{next.name}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </nav>

      <CtaBand
        title={`Ready to book ${s.name.toLowerCase()}?`}
        text="Tell us about the yard and you’ll get a written, itemized quote within one business day."
        primary={{ label: 'Start my quote', href: `/quote?service=${s.slug}` }}
      />
    </>
  );
}
