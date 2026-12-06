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

/** Approximate compass bearing (degrees from north) of each area from the shop, for the schematic only. */
const BEARING = {
  'eagle-mountain': 318,
  saginaw: 74,
  'lake-worth': 192,
  'blue-mound': 98,
  haslet: 24,
  azle: 262,
  watauga: 122,
  keller: 60,
  alliance: 40,
};

function SchematicMap() {
  const C = 250;
  const r = (miles) => 40 + miles * 12.5;
  return (
    <figure className="ticket-lg relative bg-ink p-4 text-bone sm:p-6">
      <svg viewBox="0 0 500 500" className="h-auto w-full" role="img" aria-labelledby="map-title map-desc">
        <title id="map-title">Service area schematic</title>
        <desc id="map-desc">
          Concentric rings centred on the Tanya M shop in northwest Fort Worth. Inner ring: weekly routes. Middle ring: set route days. Outer ring: by arrangement.
        </desc>
        <defs>
          <pattern id="stripes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-55)">
            <rect width="7" height="14" fill="rgba(255,255,255,0.05)" />
          </pattern>
        </defs>
        <rect width="500" height="500" fill="url(#stripes)" />
        {[3, 2, 1].map((z) => (
          <circle
            key={z}
            cx={C}
            cy={C}
            r={[0, r(7.5), r(12.8), r(16.4)][z]}
            fill={z === 1 ? 'rgba(242,106,46,0.22)' : z === 2 ? 'rgba(242,106,46,0.1)' : 'rgba(242,106,46,0.04)'}
            stroke="#F26A2E"
            strokeOpacity={z === 1 ? 0.9 : 0.5}
            strokeDasharray={z === 3 ? '4 6' : undefined}
          />
        ))}
        {/* compass */}
        <g fontSize="11" fill="#E3D6BD" fontFamily="Instrument Sans, sans-serif" textAnchor="middle">
          <text x={C} y="16">N</text>
          <text x="490" y={C + 4}>E</text>
          <text x={C} y="496">S</text>
          <text x="10" y={C + 4}>W</text>
        </g>
        {site.serviceArea
          .filter((a) => BEARING[a.slug] !== undefined)
          .map((a) => {
            const rad = ((BEARING[a.slug] - 90) * Math.PI) / 180;
            const x = C + Math.cos(rad) * r(a.miles);
            const y = C + Math.sin(rad) * r(a.miles);
            const label = a.name.replace(' / Far North Fort Worth', '');
            // Labels sit outside the dot, flipping inward when they would run off the edge.
            const right = x >= C ? x + 10 + label.length * 7.2 < 498 : x - 10 - label.length * 7.2 < 2;
            return (
              <g key={a.slug}>
                <rect x={x - 4} y={y - 4} width="8" height="8" fill={a.zone === 1 ? '#F26A2E' : '#F4EFE6'} />
                <text
                  x={right ? x + 10 : x - 10}
                  y={y + 4}
                  textAnchor={right ? 'start' : 'end'}
                  fontSize="13"
                  fontWeight="600"
                  fill="#F4EFE6"
                  fontFamily="Instrument Sans, sans-serif"
                >
                  {label}
                </text>
              </g>
            );
          })}
        {/* home base */}
        <g>
          <circle cx={C} cy={C} r="16" fill="#F26A2E" />
          <path d={`M${C - 7} ${C + 5}V${C - 2}L${C} ${C - 8}L${C + 7} ${C - 2}V${C + 5}Z`} fill="#13201A" />
          <text x={C} y={C + 36} textAnchor="middle" fontSize="12" fontWeight="700" fill="#F4EFE6" fontFamily="Instrument Sans, sans-serif">
            Tanya M · 76179
          </text>
        </g>
      </svg>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[0.78rem] text-caliche">
        <span>Schematic, not to scale. Rings show scheduling zones, not exact boundaries.</span>
        <Placeholder>Swap for embedded map</Placeholder>
      </figcaption>
    </figure>
  );
}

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

      <section className="frame -mt-10 grid gap-10 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SchematicMap />
        </div>
        <div className="grid content-start gap-6 lg:col-span-5 lg:pt-16">
          <ZipCheck />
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
