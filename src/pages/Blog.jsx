import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaBand, PageHero, Reveal } from '@/components/ui';
import { posts } from '@/data/content';
import { formatDate } from '@/lib/date';

const TOPICS = [
  { title: 'Spring', text: 'Scalping, pre-emergent and first feedings.' },
  { title: 'Summer', text: 'Watering, mowing heights and heat stress.' },
  { title: 'Fall', text: 'Recovery feeding, leaves and freeze prep.' },
  { title: 'Winter', text: 'Pruning windows and dormant-season care.' },
];

export default function Blog() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [lead, ...rest] = sorted;
  return (
    <>
      <Seo title="Field Notes: Lawn Advice for North Texas" description="Practical lawn care advice for Fort Worth homeowners: scalping Bermuda, summer watering, mowing heights and seasonal timing." />
      <PageHero
        tag="Field notes"
        title="Lawn advice written for North Texas."
        lede="Practical notes from the field on warm-season grass, clay soil and Fort Worth weather. Useful whether or not you ever hire us."
      />

      <section aria-label="Latest field notes" className="frame -mt-12 pb-16">
        {/* Lead story: split image/text ticket */}
        <Reveal>
          <Link to={`/blog/${lead.slug}`} className="ticket-lg group grid overflow-hidden bg-paper shadow-xl lg:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
              <Img src={lead.image} alt={lead.alt} priority sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col p-8 sm:p-12">
              <p className="flex flex-wrap items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-sage">
                <span className="ticket-sm bg-ember px-2.5 py-1 text-ink">Latest</span> {lead.tag}
              </p>
              <h2 className="mt-5 text-big font-extrabold group-hover:text-ember-ink">{lead.title}</h2>
              <p className="mt-4 text-sage">{lead.dek}</p>
              <div className="perf my-8" aria-hidden="true" />
              <p className="mt-auto flex items-center justify-between gap-4 text-[0.92rem]">
                <span className="text-sage">
                  <time dateTime={lead.date}>{formatDate(lead.date)}</time> · {lead.read}
                </span>
                <span className="inline-flex items-center gap-2 font-semibold">
                  Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </p>
            </div>
          </Link>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {rest.map((p) => (
            <Reveal key={p.slug} className="lg:col-span-7">
              <Link to={`/blog/${p.slug}`} className="ticket group grid h-full gap-0 overflow-hidden bg-paper sm:grid-cols-[14rem_1fr]">
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                  <Img src={p.image} alt={p.alt} sizes="(min-width:640px) 14rem, 100vw" className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="p-7">
                  <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-sage">{p.tag} · {p.read}</p>
                  <h2 className="mt-3 text-[1.45rem] font-bold leading-tight group-hover:text-ember-ink">{p.title}</h2>
                  <p className="mt-3 text-[0.96rem] text-sage">{p.dek}</p>
                  <p className="mt-5 text-[0.86rem] text-sage"><time dateTime={p.date}>{formatDate(p.date)}</time></p>
                </div>
              </Link>
            </Reveal>
          ))}
          <aside aria-labelledby="topics-title" className="ticket on-ink bg-ink p-8 text-bone lg:col-span-5">
            <p className="tag">Coming through the year</p>
            <h2 id="topics-title" className="mt-4 text-[1.6rem] font-bold">Seasonal topics</h2>
            <ul className="mt-6 grid gap-px bg-rule-dark">
              {TOPICS.map((t) => (
                <li key={t.title} className="flex gap-4 bg-ink py-3.5">
                  <span className="w-20 shrink-0 font-display font-bold text-ember">{t.title}</span>
                  <span className="text-[0.95rem] text-caliche">{t.text}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <CtaBand title="Rather we handled it?" text="Your plan follows the North Texas lawn calendar, so the timing in these notes is built in." />
    </>
  );
}
