import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import Seo from '@/components/Seo';
import { CtaBand, PageHero, Placeholder, Reveal, SectionHead } from '@/components/ui';
import { oneOffPricing, planRows, plans, pricingFactors } from '@/data/content';

function Cell({ v }) {
  if (v === true)
    return (
      <span className="ticket-sm mx-auto grid h-8 w-8 place-items-center bg-ember text-ink">
        <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  if (v === false)
    return (
      <span className="mx-auto grid h-8 w-8 place-items-center text-sage/60">
        <Minus className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className={`text-[0.92rem] font-semibold ${v === 'Add-on' ? 'text-sage' : ''}`}>{v}</span>;
}

export default function Pricing() {
  const groups = [...new Set(planRows.map((r) => r.group))];
  return (
    <>
      <Seo
        title="Pricing & Plans"
        description="How Tanya M LLC prices lawn care in Fort Worth: what affects the price, three plans compared side by side, and how one-off jobs are quoted."
      />
      <PageHero
        tag="Pricing"
        title="Priced for your yard, put in writing."
        lede="Every quote is built from your actual lawn, measured on a walk-through, so you never pay for square footage you don’t have or extras you didn’t ask for."
      />

      {/* What drives the price: split with a sample quote ticket. */}
      <section aria-labelledby="factors-title" className="frame grid gap-12 py-20 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHead id="factors-title" tag="How pricing works" title="Six things set the price." titleClass="text-big font-extrabold" />
          <ol className="mt-10 grid gap-px bg-rule sm:grid-cols-2">
            {pricingFactors.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 2) * 60} className="bg-bone p-6">
                <span className="font-display text-[0.9rem] font-bold text-ember-ink">0{i + 1}</span>
                <h3 className="mt-2 text-[1.2rem] font-bold">{f.title}</h3>
                <p className="mt-2 text-[0.96rem] text-sage">{f.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <aside aria-label="What a quote looks like" className="lg:col-span-5">
          <div className="ticket bg-paper p-8 lg:sticky lg:top-28">
            <div className="flex items-center justify-between">
              <p className="text-[0.72rem] font-semibold uppercase tracking-tag text-sage">Your written quote</p>
              <span className="swath-ember h-2.5 w-12" aria-hidden="true" />
            </div>
            <p className="mt-3 font-display text-[1.5rem] font-bold leading-tight">What you’ll receive within one business day</p>
            <div className="perf my-6" aria-hidden="true" />
            <ul className="grid gap-3 text-[0.96rem]">
              {[
                'Measured turf and bed areas',
                'Exactly what each visit includes',
                'Visit frequency and your service day',
                'Price per visit or per month',
                'Optional add-ons, priced separately',
                'Guarantee and cancellation terms',
              ].map((x) => (
                <li key={x} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-ember-ink" strokeWidth={2.5} aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <div className="perf my-6" aria-hidden="true" />
            <p className="text-[0.9rem] text-sage">No deposit for weekly service. You’re billed monthly for the visits completed.</p>
          </div>
        </aside>
      </section>

      {/* Plan comparison table */}
      <section aria-labelledby="plans-title" className="bg-paper py-20 sm:py-24">
        <div className="frame">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionHead id="plans-title" tag="Plans" title="Three plans, side by side." className="lg:col-span-7" />
            <p className="text-sage lg:col-span-5">
              Prices depend on the property, so they are not listed here. Each plan is quoted per visit or per month after the walk-through.{' '}
              <Placeholder>Owner may add “from” prices</Placeholder>
            </p>
          </div>

          <div className="mt-12 overflow-x-auto pb-2">
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <caption className="sr-only">Comparison of The Cut, The Yard and The Grounds plans</caption>
              <thead>
                <tr>
                  <td className="w-[38%]" />
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className="px-2 pb-4 align-bottom">
                      <div className={`ticket p-5 text-center ${p.featured ? 'on-ink bg-ink text-bone' : 'bg-bone'}`}>
                        {p.featured && <span className="ticket-sm mb-3 inline-block bg-ember px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink">Most chosen</span>}
                        <span className="block font-display text-[1.5rem] font-extrabold">{p.name}</span>
                        <span className={`mt-1 block text-[0.88rem] font-normal ${p.featured ? 'text-caliche' : 'text-sage'}`}>{p.blurb}</span>
                        <span className={`mt-3 block text-[0.78rem] font-semibold ${p.featured ? 'text-ember' : 'text-ember-ink'}`}>Best for: {p.best}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map((g) => (
                  <Fragment key={g}>
                    <tr>
                      <th scope="colgroup" colSpan={4} className="pb-2 pt-8 text-[0.75rem] font-semibold uppercase tracking-tag text-sage">
                        {g}
                      </th>
                    </tr>
                    {planRows
                      .filter((r) => r.group === g)
                      .map((r) => (
                        <tr key={r.label} className="border-t border-rule">
                          <th scope="row" className="py-4 pr-4 text-[0.98rem] font-medium">{r.label}</th>
                          {r.values.map((v, i) => (
                            <td key={plans[i].id} className={`px-2 py-4 text-center ${plans[i].featured ? 'bg-caliche/40' : ''}`}>
                              <Cell v={v} />
                            </td>
                          ))}
                        </tr>
                      ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/quote" className="btn btn-ember">
              Get my plan quoted <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            <p className="text-[0.92rem] text-sage">Add-ons can be added to any plan at any time.</p>
          </div>
        </div>
      </section>

      {/* One-off jobs */}
      <section aria-labelledby="oneoff-title" className="frame grid gap-12 py-20 sm:py-24 lg:grid-cols-12">
        <SectionHead id="oneoff-title" tag="One-off jobs" title="Not ready for a plan?" lede="Cleanups, aeration and bed work can all be booked on their own, priced per job." className="lg:col-span-4" titleClass="text-big font-extrabold" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {oneOffPricing.map((o, i) => (
            <Reveal as="li" key={o.title} delay={i * 60} className="ticket border-l-4 border-ember bg-paper p-7">
              <h3 className="text-[1.25rem] font-bold">{o.title}</h3>
              <p className="mt-2 text-sage">{o.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <CtaBand title="Get a real number for your yard." text="Most quotes come back the next business day. Quotes and walk-throughs are always free." />
    </>
  );
}
