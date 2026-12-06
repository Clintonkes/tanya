import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import Seo from '@/components/Seo';
import { CtaBand, PageHero, Placeholder, Reveal } from '@/components/ui';
import { site } from '@/config/site';

const ZONES = [
  { zone: 1, name: 'Weekly routes', text: 'Crews are in these neighborhoods every weekday. All services, any day that suits you.' },
  { zone: 2, name: 'Set route days', text: 'Weekly service on fixed days of the week. All services available.' },
  { zone: 3, name: 'By arrangement', text: 'Fertilization, aeration, cleanups and bed work, scheduled in batches.' },
];

function ZipCheck() {
  const [zip, setZip] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const check = (e) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      setError('Enter a 5-digit ZIP code.');
      setResult(null);
      return;
    }
    setError('');
    const matches = site.serviceArea.filter((a) => a.zip === zip);
    setResult({ zip, matches });
  };
  return (
    <form onSubmit={check} noValidate className="ticket bg-paper p-7 sm:p-8" aria-labelledby="zip-title">
      <h2 id="zip-title" className="text-[1.5rem] font-bold">Check your ZIP code</h2>
      <p className="mt-2 text-[0.95rem] text-sage">Find out which scheduling zone your address falls in.</p>
      <div className="mt-6 flex gap-2">
        <div className="flex-1">
          <label htmlFor="zip" className="sr-only">ZIP code</label>
          <input
            id="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
            placeholder="e.g. 76179"
            className="input"
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? 'zip-error' : 'zip-result'}
          />
        </div>
        <button type="submit" className="btn btn-ink">
          <Search aria-hidden="true" /> Check
        </button>
      </div>
      {error && <p id="zip-error" className="field-error">{error}</p>}
      <div id="zip-result" aria-live="polite" className="mt-5">
        {result &&
          (result.matches.length ? (
            <div className="border-l-4 border-ember bg-ember-soft p-4 text-[0.96rem]">
              <p className="font-semibold">Good news: we cover {result.zip}.</p>
              <p className="mt-1 text-ink/80">
                {result.matches.map((m) => m.name).join(', ')}: {ZONES[Math.min(...result.matches.map((m) => m.zone)) - 1].name.toLowerCase()}.
              </p>
              <Link to="/quote" className="link mt-2 inline-block">Start a quote</Link>
            </div>
          ) : (
            <div className="border-l-4 border-sage bg-caliche/50 p-4 text-[0.96rem]">
              <p className="font-semibold">{result.zip} isn’t on our list yet.</p>
              <p className="mt-1 text-ink/80">
                We may still be able to help, especially with one-off jobs. <Link to="/contact" className="link">Ask us</Link> or call {site.phoneDisplay}.
              </p>
            </div>
          ))}
      </div>
    </form>
  );
}

export default function ServiceAreas() {
  return (
    <>
      <Seo
        title="Service Areas"
        description="Lawn care across northwest Fort Worth, Eagle Mountain, Saginaw, Lake Worth, Blue Mound, Haslet, Azle, Watauga, Keller and the Alliance area."
      />
      <PageHero
        tag="Service areas"
        title="Northwest Fort Worth, and the neighborhoods around it."
        lede={`Our shop is on ${site.address.street}. Keeping routes tight means less time in the truck and more time on your lawn.`}
      />

      <section className="frame -mt-10 grid gap-10 pb-20 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <ZipCheck />
        </div>
        <div className="lg:col-span-7 lg:pt-16">
          <ul className="grid gap-px bg-rule">
            {ZONES.map((z) => (
              <li key={z.zone} className="flex gap-4 bg-bone p-5">
                <span className={`ticket-sm grid h-10 w-10 shrink-0 place-items-center font-display font-bold ${z.zone === 1 ? 'bg-ember text-ink' : z.zone === 2 ? 'bg-ink text-bone' : 'bg-caliche text-ink'}`}>
                  {z.zone}
                </span>
                <span>
                  <span className="block font-display text-[1.15rem] font-bold">{z.name}</span>
                  <span className="text-[0.94rem] text-sage">{z.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Area directory grouped by zone */}
      <section aria-labelledby="areas-title" className="bg-paper py-20 sm:py-24">
        <div className="frame">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="tag">Area directory</p>
              <h2 id="areas-title" className="mt-4 text-huge font-extrabold">Where you’ll see our trucks.</h2>
            </div>
            <p className="text-[0.9rem] text-sage">
              Area list to be confirmed by the owner. <Placeholder>Placeholder</Placeholder>
            </p>
          </div>
          {ZONES.map((z) => (
            <div key={z.zone} className="mt-12">
              <h3 className="flex items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-tag text-sage">
                Zone {z.zone} · {z.name}
                <span className="h-px flex-1 bg-rule" aria-hidden="true" />
              </h3>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {site.serviceArea
                  .filter((a) => a.zone === z.zone)
                  .map((a, i) => (
                    <Reveal as="li" key={a.slug} delay={i * 50} className="ticket flex flex-col bg-bone p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-display text-[1.25rem] font-bold leading-tight">{a.name}</h4>
                        <MapPin className="h-5 w-5 shrink-0 text-ember-ink" aria-hidden="true" />
                      </div>
                      <p className="mt-1 text-[0.8rem] font-semibold text-sage">
                        {a.miles === 0 ? 'Home base' : `≈ ${a.miles} mi`} · {a.zip}
                      </p>
                      <p className="mt-3 text-[0.94rem] text-ink/80">{a.note}</p>
                    </Reveal>
                  ))}
              </ul>
            </div>
          ))}
          <Link to="/contact" className="btn btn-line mt-12">
            Don’t see your area? Ask us <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaBand title="In the area? Let’s look at your lawn." text="Walk-throughs are free, and you don’t need to be home." />
    </>
  );
}
