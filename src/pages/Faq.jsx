import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Search, X } from 'lucide-react';
import Seo from '@/components/Seo';
import { AccordionItem, CtaBand, PageHero } from '@/components/ui';
import { site } from '@/config/site';
import { faqGroups } from '@/data/content';

export default function Faq() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const groups = useMemo(
    () =>
      faqGroups
        .map((g) => ({ ...g, items: q ? g.items.filter((i) => `${i.q} ${i.a}`.toLowerCase().includes(q)) : g.items }))
        .filter((g) => g.items.length),
    [q],
  );
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqGroups.flatMap((g) => g.items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } }))),
  };

  return (
    <>
      <Seo title="FAQ" description="Answers about lawn care in Fort Worth: quotes, mowing heights, scalping, watering, fertilization, scheduling, billing and our guarantee." jsonLd={schema} />
      <PageHero tag="FAQ" title="Questions, answered plainly." lede="Grouped by topic. Search to narrow them down, or ask us directly if yours isn’t here." />

      <div className="frame grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
        <aside className="lg:col-span-4" aria-label="FAQ tools">
          <div className="grid gap-6 lg:sticky lg:top-28">
            <div>
              <label htmlFor="faq-search" className="field-label">Search questions</label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-sage" aria-hidden="true" />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. scalping, watering, billing"
                  className="input !pl-11 !pr-11"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-sage hover:text-ink" aria-label="Clear search">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="field-hint" aria-live="polite">
                {q ? `${total} matching question${total === 1 ? '' : 's'}` : `${total} questions in ${faqGroups.length} topics`}
              </p>
            </div>
            <nav aria-label="FAQ topics" className="ticket bg-paper p-6">
              <p className="tag">Topics</p>
              <ul className="mt-4 grid gap-1">
                {faqGroups.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className="flex items-center justify-between gap-3 py-1.5 hover:text-ember-ink">
                      {g.title}
                      <span className="text-[0.8rem] tabular-nums text-sage">{g.items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="ticket on-ink bg-ink p-6 text-bone">
              <p className="font-display text-[1.2rem] font-bold">Didn’t find it?</p>
              <p className="mt-1 text-[0.93rem] text-caliche">We usually reply the same business day.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to="/contact" className="btn btn-ember btn-sm">Ask a question</Link>
                <a href={site.phoneHref} className="btn btn-line btn-sm">
                  <Phone aria-hidden="true" /> Call
                </a>
              </div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {groups.length === 0 && (
            <div className="ticket bg-paper p-8">
              <p className="font-display text-[1.3rem] font-bold">Nothing matches “{query}”.</p>
              <p className="mt-2 text-sage">
                Try a different word, or <Link to="/contact" className="link">send us the question</Link>.
              </p>
            </div>
          )}
          {groups.map((g, gi) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className={`scroll-mt-28 ${gi ? 'mt-14' : ''}`}>
              <div className="flex items-center gap-4">
                <span className="font-display text-[0.95rem] font-bold text-ember-ink">0{faqGroups.findIndex((x) => x.id === g.id) + 1}</span>
                <h2 id={`${g.id}-h`} className="text-[1.9rem] font-extrabold">{g.title}</h2>
              </div>
              <div className="swath-rule mt-4" aria-hidden="true" />
              <div>
                {g.items.map((i) => (
                  <AccordionItem key={`${i.q}-${Boolean(q)}`} q={i.q} a={i.a} defaultOpen={Boolean(q)} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBand title="Ready when you are." text="The quickest answer to “what will it cost?” is a free quote." />
    </>
  );
}
