import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaBand, PageHero, Reveal, SectionHead, ServiceIcon } from '@/components/ui';
import { services } from '@/data/services';
import { lawnYear } from '@/data/content';

/** Which services are active in which part of the lawn year (index into lawnYear). */
const ACTIVE = {
  'mowing-edging': [1, 2, 3, 4, 5],
  'fertilization-programs': [0, 2, 3, 4],
  'aeration-topdressing': [2, 3],
  'shrub-hedge-trimming': [0, 2, 4],
  'flower-beds-mulch': [2, 4],
  'seasonal-cleanups': [0, 1, 5],
};

export default function Services() {
  return (
    <>
      <Seo
        title="Lawn Care Services"
        description="Mowing and edging, fertilization programs, aeration and top-dressing, shrub and hedge trimming, flower beds and mulch, and seasonal cleanups for northwest Fort Worth homes."
      />
      <PageHero
        tag="Services"
        title="Everything a North Texas lawn needs."
        lede="Six services, each built around warm-season grass, heavy clay and long, hot summers. Book one on its own, or bundle them into a plan."
        aside={
          <Link to="/pricing" className="link mt-6 inline-block">
            Compare plans
          </Link>
        }
      />

      {/* Service index: alternating ticket cards in a two-column split. */}
      <section aria-label="All services" className="frame py-20 sm:py-24">
        <ul className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 80} className={i % 2 ? 'md:translate-y-16' : ''}>
              <Link to={`/services/${s.slug}`} className="ticket group block bg-paper transition-colors hover:bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Img src={s.image.src} alt={s.image.alt} sizes="(min-width:768px) 45vw, 100vw" className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="ticket-sm absolute left-5 top-5 bg-ink px-3 py-1.5 font-display text-[0.9rem] font-bold text-ember">{s.no}</span>
                </div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-[1.75rem] font-bold leading-tight">{s.name}</h2>
                    <ServiceIcon name={s.icon} className="h-7 w-7 shrink-0 text-ember-ink" />
                  </div>
                  <p className="mt-3 text-sage">{s.lede}</p>
                  <div className="perf my-6" aria-hidden="true" />
                  <p className="text-[0.88rem]"><span className="font-semibold">How often: </span><span className="text-sage">{s.cadence}</span></p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                    Service details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Season matrix: when each service happens through the year. */}
      <section aria-labelledby="matrix-title" className="mt-16 border-t border-rule bg-paper py-20 sm:py-24">
        <div className="frame">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHead id="matrix-title" tag="Through the year" title="When each service happens." className="lg:col-span-7" />
            <p className="text-sage lg:col-span-4 lg:col-start-9">
              Your plan follows the North Texas lawn calendar. This chart shows when each service is usually scheduled.
            </p>
          </div>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[46rem] border-collapse text-left">
              <caption className="sr-only">Services by season. A check means the service is typically scheduled in that period.</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-4 pr-4 text-[0.78rem] font-semibold uppercase tracking-tag text-sage">Service</th>
                  {lawnYear.map((m) => (
                    <th key={m.months} scope="col" className="px-2 py-4 text-center">
                      <span className="block text-[0.95rem] font-bold">{m.season}</span>
                      <span className="block text-[0.75rem] font-normal text-sage">{m.months}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug} className="border-b border-rule">
                    <th scope="row" className="py-4 pr-4">
                      <Link to={`/services/${s.slug}`} className="font-display text-[1.05rem] font-semibold hover:text-ember-ink">{s.name}</Link>
                    </th>
                    {lawnYear.map((m, i) => {
                      const on = ACTIVE[s.slug].includes(i);
                      return (
                        <td key={m.months} className="px-2 py-4 text-center">
                          {on ? (
                            <span className="ticket-sm mx-auto grid h-8 w-8 place-items-center bg-ember text-ink">
                              <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                              <span className="sr-only">Yes</span>
                            </span>
                          ) : (
                            <span className="mx-auto grid h-8 w-8 place-items-center text-rule">
                              <Minus className="h-4 w-4" aria-hidden="true" />
                              <span className="sr-only">No</span>
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which services you need?" text="Tell us what is bothering you about the lawn. We’ll walk it and recommend only what will make a difference." />
    </>
  );
}
