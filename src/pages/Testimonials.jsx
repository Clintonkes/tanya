import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquareText, Quote as QuoteIcon, ShieldCheck, Star } from 'lucide-react';
import Seo from '@/components/Seo';
import { CtaBand, PageHero, Placeholder, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { testimonials } from '@/data/content';

const PROMISES = [
  { icon: ShieldCheck, title: 'Real clients only', text: 'Every review here comes from a client we have actually served, published with their permission.' },
  { icon: MessageSquareText, title: 'Unedited words', text: 'We may shorten a review for length, but we never rewrite what a client said.' },
  { icon: Star, title: 'Linked to the source', text: 'Ratings link back to the public platform where they were left, so you can check them yourself.' },
];

export default function Testimonials() {
  const services = useMemo(() => ['All', ...new Set(testimonials.map((t) => t.service))], []);
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? testimonials : testimonials.filter((t) => t.service === filter);

  return (
    <>
      <Seo title="Client Reviews" description="What northwest Fort Worth homeowners say about Tanya M LLC lawn care, and how we collect and publish reviews." />
      <PageHero
        tag="Client reviews"
        title="Judge us by our clients’ yards."
        lede="We only publish verified reviews from real clients. Until those are collected, every space on this page is clearly marked as a placeholder."
      />

      {/* Rating summary + review promises */}
      <section className="frame -mt-10 grid gap-6 pb-16 lg:grid-cols-12">
        <div className="ticket on-ink relative overflow-hidden bg-moss p-8 text-bone lg:col-span-4">
          <div className="swath-ember absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />
          <p className="text-[0.75rem] font-semibold uppercase tracking-tag text-caliche">Average rating</p>
          <p className="mt-3 font-display text-[4.5rem] font-extrabold leading-none">[X.X]</p>
          <div className="mt-3 flex gap-1 text-ember" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-5 w-5" fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <p className="mt-4 text-[0.92rem] text-caliche">From [N] verified reviews on [platform].</p>
          <Placeholder className="mt-4 text-caliche">Link verified reviews</Placeholder>
        </div>
        <ul className="grid gap-px bg-rule sm:grid-cols-3 lg:col-span-8">
          {PROMISES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="bg-bone p-7">
              <Icon className="h-6 w-6 text-ember-ink" strokeWidth={1.6} aria-hidden="true" />
              <h2 className="mt-4 text-[1.2rem] font-bold">{title}</h2>
              <p className="mt-2 text-[0.95rem] text-sage">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="wall-title" className="bg-paper py-20 sm:py-24">
        <div className="frame">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="tag">Review wall</p>
              <h2 id="wall-title" className="mt-4 text-huge font-extrabold">By service.</h2>
            </div>
            <div role="group" aria-label="Filter reviews by service" className="flex flex-wrap gap-2">
              {services.map((s) => (
                <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)} className={`btn btn-sm ${filter === s ? 'btn-ink' : 'btn-line'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">Showing {list.length} review{list.length === 1 ? '' : 's'}</p>

          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {list.map((t, i) => (
              <Reveal as="li" key={t.id} delay={(i % 3) * 70}>
                <figure className={`ticket flex h-full flex-col p-8 ${i % 4 === 0 ? 'on-ink bg-ink text-bone' : 'bg-bone'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <QuoteIcon className="h-8 w-8 text-ember" strokeWidth={1.5} aria-hidden="true" />
                    {t.placeholder && <Placeholder>Placeholder review</Placeholder>}
                  </div>
                  <blockquote className={`mt-5 flex-1 font-display text-[1.15rem] font-medium leading-snug ${i % 4 === 0 ? 'text-caliche' : 'text-ink/70'}`}>{t.quote}</blockquote>
                  <div className="perf my-6" aria-hidden="true" />
                  <figcaption className="text-[0.92rem]">
                    <span className="block font-semibold">{t.name}</span>
                    <span className={i % 4 === 0 ? 'text-caliche' : 'text-sage'}>
                      {t.area} · {t.service}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Leave a review */}
      <section aria-labelledby="leave-title" className="frame grid gap-10 py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="tag">Already a client?</p>
          <h2 id="leave-title" className="mt-4 text-big font-extrabold">Tell your neighbors how it’s going.</h2>
          <p className="mt-4 max-w-lg text-sage">
            A few honest sentences help other Fort Worth homeowners decide, and tell us what to keep doing. If something isn’t right, tell us first so we can fix it.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              Review us on {s.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
          <Link to="/contact" className="btn btn-ink">Send private feedback</Link>
        </div>
      </section>

      <CtaBand title="Become the next review on this page." text="Start with a free walk-through and a written quote." />
    </>
  );
}
