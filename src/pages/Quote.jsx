import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Check, Lock, Phone, RotateCcw } from 'lucide-react';
import Seo from '@/components/Seo';
import { ServiceIcon, Spinner } from '@/components/ui';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { useStoredState } from '@/lib/hooks';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required, todayISO } from '@/lib/validate';
import { formatDate } from '@/lib/date';

/* ── Options (lawn-care specific) ────────────────────────────────────────── */
const ARRANGEMENT = [
  { v: 'Ongoing plan', d: 'Regular visits, one monthly invoice' },
  { v: 'One-time job', d: 'A single visit or project' },
  { v: 'Not sure yet', d: 'Help me decide' },
];
const GRASS = [
  { v: 'Bermuda', d: 'Fine blades, spreads fast, goes brown in winter' },
  { v: 'St. Augustine', d: 'Wide, flat blades, likes some shade' },
  { v: 'Zoysia', d: 'Dense and soft, slow to spread' },
  { v: 'Buffalograss / native', d: 'Low-water, fine and curly' },
  { v: 'Not sure', d: 'We’ll identify it on the walk-through' },
];
const LAWN_SIZE = ['Under 3,000 sq ft', '3,000 – 6,000 sq ft', '6,000 – 10,000 sq ft', '10,000 sq ft – ½ acre', 'Over ½ acre', 'Not sure'];
const CONDITION = [
  { v: 'Healthy', d: 'Just needs reliable upkeep' },
  { v: 'Patchy or weedy', d: 'Needs a season of work' },
  { v: 'Overgrown', d: 'Needs a catch-up visit first' },
];
const IRRIGATION = ['In-ground sprinklers', 'Hoses / hand-watering', 'None', 'Not sure'];
const FEATURES = ['Slopes or drainage swale', 'Dog in the yard', 'Locked or coded gate', 'Pool', 'Playset or trampoline', 'Large trees (leaf drop)'];
const FREQUENCY = [
  { v: 'Weekly', d: 'Best for Bermuda in season' },
  { v: 'Every other week', d: 'Slower lawns, tighter budgets' },
  { v: 'One-time cut', d: 'Listing, event or catch-up' },
];
const CLIPPINGS = ['Mulch them in', 'Bag and haul', 'Your recommendation'];
const LAWN_ISSUES = ['Weeds', 'Yellowing', 'Thin or bare patches', 'Brown patches', 'Water runs off', 'Hard, compacted soil'];
const SHRUB_COUNT = ['1 – 10 shrubs', '11 – 25 shrubs', '26+ shrubs or long hedges'];
const MULCH = ['Shredded hardwood', 'Cedar', 'Native blend', 'Recommend for me'];
const CLEANUPS = ['Spring scalp & cleanup', 'Fall leaf removal', 'Storm or freeze debris'];
const TOPDRESS = ['Aerate only', 'Aerate + compost top-dressing', 'Advise me'];
const START = ['As soon as possible', 'Within 2 weeks', 'This month', 'Next season / flexible'];
const WALK = ['No need, gates will be open', 'I’d like to be there'];
const CONTACT_BY = ['Text', 'Phone call', 'Email'];

const STEPS = [
  { id: 'services', title: 'Services', hint: 'What do you need?' },
  { id: 'lawn', title: 'Your lawn', hint: 'Grass, size, condition' },
  { id: 'details', title: 'Specifics', hint: 'A few details per service' },
  { id: 'timing', title: 'Timing', hint: 'When to start' },
  { id: 'contact', title: 'Contact', hint: 'Where to send the quote' },
];

const blank = {
  services: [],
  arrangement: '',
  grass: '',
  lawnSize: '',
  condition: '',
  irrigation: '',
  features: [],
  frequency: '',
  clippings: '',
  issues: [],
  shrubs: '',
  crape: '',
  mulch: '',
  cleanups: [],
  topdress: '',
  start: '',
  date: '',
  walk: '',
  name: '',
  email: '',
  phone: '',
  address: '',
  zip: '',
  contactBy: 'Text',
  notes: '',
  consent: false,
};

const has = (d, slug) => d.services.includes(slug);
const ZIPS = new Set(site.serviceArea.map((a) => a.zip));

function validate(step, d) {
  const e = {};
  if (step === 0) {
    if (!d.services.length) e.services = 'Choose at least one service.';
    if (!d.arrangement) e.arrangement = 'Choose ongoing plan, one-time job, or not sure.';
  }
  if (step === 1) {
    if (!d.grass) e.grass = 'Choose your grass type, or “Not sure”.';
    if (!d.lawnSize) e.lawnSize = 'Choose an approximate lawn size.';
    if (!d.condition) e.condition = 'Choose the closest description.';
  }
  if (step === 2) {
    if (has(d, 'mowing-edging') && !d.frequency) e.frequency = 'Choose how often you’d like mowing.';
    if (has(d, 'shrub-hedge-trimming') && !d.shrubs) e.shrubs = 'Choose roughly how many shrubs.';
    if (has(d, 'seasonal-cleanups') && !d.cleanups.length) e.cleanups = 'Choose at least one cleanup.';
    if (has(d, 'aeration-topdressing') && !d.topdress) e.topdress = 'Choose an aeration option.';
  }
  if (step === 3) {
    if (!d.start) e.start = 'Choose when you’d like to start.';
    if (d.date && d.date < todayISO()) e.date = 'Choose today or a later date.';
    if (!d.walk) e.walk = 'Let us know about the walk-through.';
  }
  if (step === 4) {
    if (!required(d.name)) e.name = 'Enter your name.';
    if (!isEmail(d.email)) e.email = 'Enter a valid email address, like name@example.com.';
    if (!isPhone(d.phone)) e.phone = 'Enter a 10-digit US phone number.';
    if (!required(d.address) || d.address.trim().length < 6) e.address = 'Enter the street address of the property.';
    if (!/^\d{5}$/.test(d.zip)) e.zip = 'Enter a 5-digit ZIP code.';
    if (!d.consent) e.consent = 'Please confirm we may contact you about this quote.';
  }
  return e;
}

/* ── Field pieces ────────────────────────────────────────────────────────── */
function Err({ id, msg }) {
  if (!msg) return null;
  return (
    <p id={id} className="field-error">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {msg}
    </p>
  );
}

/** Option tiles with radio or checkbox semantics. */
function Choice({ name, legend, options, value, onChange, error, multiple = false, cols = 'sm:grid-cols-2', hint }) {
  const errId = `${name}-err`;
  return (
    <fieldset aria-describedby={error ? errId : undefined} data-field={name}>
      <legend className="field-label">
        {legend}
        {hint && <span className="ml-2 font-normal text-sage">{hint}</span>}
      </legend>
      <div className={`mt-1 grid gap-2 ${cols}`}>
        {options.map((o) => {
          const v = typeof o === 'string' ? o : o.v;
          const desc = typeof o === 'string' ? null : o.d;
          const checked = multiple ? value.includes(v) : value === v;
          return (
            <label key={v} className={`choice items-center ${error && !checked ? '!bg-[#FBEDEA]' : ''}`}>
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={name}
                value={v}
                checked={checked}
                aria-invalid={error ? 'true' : undefined}
                onChange={() => onChange(multiple ? (checked ? value.filter((x) => x !== v) : [...value, v]) : v)}
                className="sr-only"
              />
              <span className={`grid h-5 w-5 shrink-0 place-items-center ${checked ? 'bg-ember text-ink' : 'bg-bone shadow-[inset_0_0_0_1.5px_#56635A]'} ${multiple ? '' : 'rounded-full'}`} aria-hidden="true">
                {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
              <span>
                <span className="block font-medium">{v}</span>
                {desc && <span className="choice-sub block">{desc}</span>}
              </span>
            </label>
          );
        })}
      </div>
      <Err id={errId} msg={error} />
    </fieldset>
  );
}

function Field({ id, label, error, hint, optional, children }) {
  return (
    <div data-field={id}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="ml-2 font-normal text-sage">Optional</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      <Err id={`${id}-err`} msg={error} />
    </div>
  );
}

const inputProps = (id, error, hint) => ({
  id,
  name: id,
  'aria-invalid': error ? 'true' : undefined,
  'aria-describedby': error ? `${id}-err` : hint ? `${id}-hint` : undefined,
  className: 'input',
});

/* ── Summary rows (sidebar, confirmation, payload) ───────────────────────── */
function summaryRows(d) {
  const names = services.filter((s) => d.services.includes(s.slug)).map((s) => s.name);
  const rows = [
    ['Services', names.join(', ')],
    ['Arrangement', d.arrangement],
    ['Grass', d.grass],
    ['Lawn size', d.lawnSize],
    ['Condition', d.condition],
    ['Irrigation', d.irrigation],
    ['Yard features', d.features.join(', ')],
    ['Mowing', [d.frequency, d.clippings && `clippings: ${d.clippings.toLowerCase()}`].filter(Boolean).join(', ')],
    ['Lawn issues', d.issues.join(', ')],
    ['Shrubs', [d.shrubs, d.crape === 'Yes' && 'includes crape myrtles'].filter(Boolean).join(', ')],
    ['Mulch', d.mulch],
    ['Cleanups', d.cleanups.join(', ')],
    ['Aeration', d.topdress],
    ['Start', [d.start, d.date && `from ${formatDate(d.date)}`].filter(Boolean).join(', ')],
    ['Walk-through', d.walk],
    ['Property', [d.address.trim(), d.zip].filter(Boolean).join(', ')],
  ];
  return rows.filter(([, v]) => v);
}

function Summary({ d, step }) {
  const rows = summaryRows(d);
  return (
    <div className="ticket on-ink bg-ink text-bone">
      <div className="swath-ember h-2" aria-hidden="true" />
      <div className="p-7">
        <div className="flex items-center justify-between">
          <p className="text-[0.72rem] font-semibold uppercase tracking-tag text-caliche">Your request</p>
          <p className="text-[0.78rem] tabular-nums text-caliche">
            Step {Math.min(step + 1, STEPS.length)} / {STEPS.length}
          </p>
        </div>
        <h2 className="mt-2 font-display text-[1.45rem] font-bold">Quote summary</h2>
        <div className="perf my-5" aria-hidden="true" />
        {rows.length === 0 ? (
          <p className="text-[0.94rem] text-caliche">Your choices will appear here as you go, so you can check everything before sending.</p>
        ) : (
          <dl className="grid gap-3 text-[0.92rem]" aria-live="polite">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3">
                <dt className="text-caliche">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="perf my-5" aria-hidden="true" />
        <p className="flex items-start gap-2 text-[0.84rem] text-caliche">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
          Saved in this browser until you send it. We never share your details.
        </p>
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */
export default function Quote() {
  const [params] = useSearchParams();
  const [d, setD] = useStoredState('tm-quote-draft-v1', blank);
  const [step, setStep] = useStoredState('tm-quote-step-v1', 0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [serverError, setServerError] = useState('');
  const [slow, setSlow] = useState(false);
  const [result, setResult] = useState(null);
  const [sent, setSent] = useState(null);
  const headRef = useRef(null);
  const firstRender = useRef(true);

  const set = (k) => (v) => {
    setD((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const setInput = (k, fmt) => (e) => set(k)(fmt ? fmt(e.target.value) : e.target.type === 'checkbox' ? e.target.checked : e.target.value);

  // Pre-select a service from ?service=slug (links on service pages).
  useEffect(() => {
    const slug = params.get('service');
    if (slug && services.some((s) => s.slug === slug)) {
      setD((p) => (p.services.includes(slug) ? p : { ...p, services: [...p.services, slug] }));
    }
  }, [params, setD]);

  // Move focus to the step heading on step change (not on first load).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headRef.current?.focus();
    headRef.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [step, status === 'done']); // eslint-disable-line react-hooks/exhaustive-deps

  const safeStep = Math.min(Math.max(0, step), STEPS.length - 1);
  const pct = status === 'done' ? 100 : Math.round(((safeStep + 1) / STEPS.length) * 100);
  const detailServices = useMemo(() => services.filter((s) => d.services.includes(s.slug)), [d.services]);

  const focusFirstError = (e) => {
    const key = Object.keys(e)[0];
    requestAnimationFrame(() => document.querySelector(`[data-field="${key}"] input, [data-field="${key}"] select, [data-field="${key}"] textarea`)?.focus());
  };

  const next = () => {
    const e = validate(safeStep, d);
    setErrors(e);
    if (Object.keys(e).length) return focusFirstError(e);
    setStep(Math.min(safeStep + 1, STEPS.length - 1));
  };
  const back = () => {
    setErrors({});
    setStep(Math.max(0, safeStep - 1));
  };
  const goTo = (i) => {
    if (i >= safeStep) return;
    setErrors({});
    setStep(i);
  };

  const reset = () => {
    setD(blank);
    setStep(0);
    setErrors({});
    setStatus('idle');
    setResult(null);
    setSent(null);
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (safeStep < STEPS.length - 1) return next();
    const e = validate(safeStep, d);
    setErrors(e);
    if (Object.keys(e).length) return focusFirstError(e);
    setStatus('sending');
    setServerError('');
    const timer = setTimeout(() => setSlow(true), site.formSettings.slowNoticeMs);
    const rows = summaryRows(d);
    const notes = [
      ...rows.filter(([k]) => !['Services', 'Lawn size', 'Property'].includes(k)).map(([k, v]) => `${k}: ${v}`),
      `Preferred contact: ${d.contactBy}`,
      !ZIPS.has(d.zip) && 'ZIP outside listed service areas: confirm coverage',
      d.notes.trim() && `Notes: ${d.notes.trim()}`,
    ].filter(Boolean);
    try {
      const res = await submitForm('quote', {
        address: `${d.address.trim()}, ${d.zip}`,
        name: d.name.trim(),
        email: d.email.trim(),
        phone: d.phone,
        frequency: d.frequency || d.arrangement || null,
        preferred_date: d.date || null,
        preferred_time: d.start,
        service: rows.find(([k]) => k === 'Services')?.[1] || null,
        lawn_size: d.lawnSize,
        notes: notes.join('\n'),
      });
      setResult(res);
      setSent({ ...d });
      setStatus('done');
      setD(blank);
      setStep(0);
    } catch (err) {
      setServerError(err.message);
      setStatus('error');
    } finally {
      clearTimeout(timer);
      setSlow(false);
    }
  };

  /* ── Confirmation ── */
  if (status === 'done' && sent) {
    const ref = result?.reference;
    return (
      <>
        <Seo title="Quote request received" description="Your Tanya M lawn care quote request has been received." noindex />
        <section className="on-ink relative -mt-[var(--header-h)] overflow-hidden bg-ink pt-[var(--header-h)] text-bone">
          <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="frame relative grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="ticket-sm grid h-16 w-16 place-items-center bg-ember text-ink" aria-hidden="true">
                <Check className="h-8 w-8" strokeWidth={2.5} />
              </span>
              <h1 ref={headRef} tabIndex={-1} className="mt-8 text-huge font-extrabold outline-none">
                Thanks, {sent.name.trim().split(' ')[0]}. Your request is in.
              </h1>
              <p className="mt-5 max-w-xl text-[1.1rem] text-caliche">
                We’ll be in touch by {sent.contactBy.toLowerCase()} within one business day to confirm a walk-through time. Your written quote follows the walk-through.
              </p>
              {ref && (
                <p className="ticket-sm mt-8 inline-flex items-center gap-3 bg-moss px-5 py-3">
                  <span className="text-[0.78rem] font-semibold uppercase tracking-tag text-caliche">Reference</span>
                  <span className="font-display text-[1.3rem] font-bold tracking-wide text-ember">{ref}</span>
                </p>
              )}
              <ol className="mt-12 grid gap-4 sm:grid-cols-3">
                {[
                  ['Today', 'We review your request and check the route.'],
                  ['Next business day', 'We confirm a walk-through time with you.'],
                  ['After the visit', 'Your written, itemized quote arrives.'],
                ].map(([t, x], i) => (
                  <li key={t} className="ticket bg-moss p-5">
                    <span className="font-display font-bold text-ember">0{i + 1}</span>
                    <p className="mt-2 font-semibold">{t}</p>
                    <p className="mt-1 text-[0.92rem] text-caliche">{x}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/" className="btn btn-ember">Back to home</Link>
                <Link to="/blog" className="btn btn-line">Read our field notes</Link>
                <button type="button" onClick={reset} className="btn btn-line">
                  <RotateCcw aria-hidden="true" /> Start another quote
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <Summary d={sent} step={STEPS.length} />
              <p className="mt-4 text-[0.9rem] text-caliche">
                Need to change something? Call <a href={site.phoneHref} className="link">{site.phoneDisplay}</a> or email{' '}
                <a href={site.emailHref} className="link">{site.email}</a>.
              </p>
            </div>
          </div>
        </section>
      </>
    );
  }

  /* ── Wizard ── */
  const cur = STEPS[safeStep];
  return (
    <>
      <Seo
        title="Get a Free Lawn Care Quote"
        description="Request a free, written lawn care quote from Tanya M LLC in northwest Fort Worth. Five quick steps covering your services, grass, lawn size and timing."
      />
      {/* Compact header with segmented progress. */}
      <section className="on-ink relative -mt-[var(--header-h)] overflow-hidden bg-ink pb-10 pt-[calc(var(--header-h)+3rem)] text-bone">
        <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="frame relative">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="tag">Free quote · about 3 minutes</p>
              <h1 className="mt-4 text-huge font-extrabold">Tell us about your lawn.</h1>
            </div>
            <p className="max-w-sm text-caliche">Five short steps. Your progress saves in this browser, so you can leave and come back.</p>
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between text-[0.85rem]">
              <p id="progress-label" className="font-semibold">
                Step {safeStep + 1} of {STEPS.length}: {cur.title}
              </p>
              <p className="tabular-nums text-caliche">{pct}%</p>
            </div>
            <div
              role="progressbar"
              aria-labelledby="progress-label"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              className="mt-3 h-3 w-full bg-moss"
            >
              <div className="swath-ember h-full transition-[width] duration-500" style={{ width: `${pct}%` }} />
            </div>
            <ol className="mt-4 hidden grid-cols-5 gap-2 md:grid">
              {STEPS.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    disabled={i >= safeStep}
                    aria-current={i === safeStep ? 'step' : undefined}
                    className={`w-full text-left text-[0.82rem] disabled:cursor-default ${i === safeStep ? 'text-bone' : i < safeStep ? 'text-caliche underline decoration-rule-dark underline-offset-4 hover:text-ember' : 'text-caliche/60'}`}
                  >
                    <span className="font-semibold">{String(i + 1).padStart(2, '0')}</span> {s.title}
                    {i < safeStep && <Check className="ml-1 inline h-3.5 w-3.5 text-ember" aria-label="(done)" />}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="frame grid gap-10 py-12 sm:py-16 lg:grid-cols-12">
        <form onSubmit={submit} noValidate className="lg:col-span-7" aria-labelledby="step-title">
          <div className="ticket bg-paper p-6 sm:p-10">
            <p className="text-[0.75rem] font-semibold uppercase tracking-tag text-ember-ink">{cur.hint}</p>
            <h2 id="step-title" ref={headRef} tabIndex={-1} className="mt-2 scroll-mt-28 text-big font-extrabold outline-none">
              {cur.title}
            </h2>
            <div className="swath-rule my-7" aria-hidden="true" />

            {Object.values(errors).some(Boolean) && (
              <div role="alert" className="mb-7 flex items-start gap-3 border-l-4 border-error bg-[#FBEDEA] p-4 text-[0.95rem] text-error">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Please fix the highlighted {Object.values(errors).filter(Boolean).length === 1 ? 'field' : 'fields'} to continue.</span>
              </div>
            )}

            <div className="grid gap-8">
              {safeStep === 0 && (
                <>
                  <fieldset aria-describedby={errors.services ? 'services-err' : undefined} data-field="services">
                    <legend className="field-label">Which services should we quote? <span className="font-normal text-sage">Choose all that apply</span></legend>
                    <div className="mt-1 grid gap-2 sm:grid-cols-2">
                      {services.map((s) => {
                        const checked = d.services.includes(s.slug);
                        return (
                          <label key={s.slug} className={`choice ${errors.services && !checked ? '!bg-[#FBEDEA]' : ''}`}>
                            <input
                              type="checkbox"
                              name="services"
                              value={s.slug}
                              checked={checked}
                              aria-invalid={errors.services ? 'true' : undefined}
                              onChange={() => set('services')(checked ? d.services.filter((x) => x !== s.slug) : [...d.services, s.slug])}
                              className="sr-only"
                            />
                            <span className={`ticket-sm grid h-10 w-10 shrink-0 place-items-center ${checked ? 'bg-ember text-ink' : 'bg-caliche text-ink'}`} aria-hidden="true">
                              {checked ? <Check className="h-5 w-5" strokeWidth={2.5} /> : <ServiceIcon name={s.icon} className="h-5 w-5" />}
                            </span>
                            <span>
                              <span className="block font-semibold">{s.name}</span>
                              <span className="choice-sub block">{s.cadence.split(',')[0]}</span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    <Err id="services-err" msg={errors.services} />
                  </fieldset>
                  <Choice name="arrangement" legend="Ongoing plan or one-time job?" options={ARRANGEMENT} value={d.arrangement} onChange={set('arrangement')} error={errors.arrangement} cols="sm:grid-cols-3" />
                </>
              )}

              {safeStep === 1 && (
                <>
                  <Choice name="grass" legend="What kind of grass do you have?" options={GRASS} value={d.grass} onChange={set('grass')} error={errors.grass} />
                  <Choice name="lawnSize" legend="About how big is the lawn?" hint="Front and back combined" options={LAWN_SIZE} value={d.lawnSize} onChange={set('lawnSize')} error={errors.lawnSize} cols="grid-cols-2 sm:grid-cols-3" />
                  <Choice name="condition" legend="How is it looking right now?" options={CONDITION} value={d.condition} onChange={set('condition')} error={errors.condition} cols="sm:grid-cols-3" />
                  <Choice name="irrigation" legend="How is the lawn watered?" options={IRRIGATION} value={d.irrigation} onChange={set('irrigation')} cols="grid-cols-2" hint="Optional" />
                  <Choice name="features" legend="Anything we should know about the yard?" hint="Optional" options={FEATURES} value={d.features} onChange={set('features')} multiple />
                </>
              )}

              {safeStep === 2 && (
                <>
                  {detailServices.length === 0 && <p className="text-sage">Go back and choose a service first.</p>}
                  {has(d, 'mowing-edging') && (
                    <div className="grid gap-6 border-l-4 border-ember pl-5">
                      <p className="flex items-center gap-2 font-display text-[1.2rem] font-bold"><ServiceIcon name="Scissors" className="h-5 w-5 text-ember-ink" /> Mowing & edging</p>
                      <Choice name="frequency" legend="How often?" options={FREQUENCY} value={d.frequency} onChange={set('frequency')} error={errors.frequency} cols="sm:grid-cols-3" />
                      <Choice name="clippings" legend="Clippings" hint="Optional" options={CLIPPINGS} value={d.clippings} onChange={set('clippings')} cols="sm:grid-cols-3" />
                    </div>
                  )}
                  {has(d, 'fertilization-programs') && (
                    <div className="grid gap-6 border-l-4 border-ember pl-5">
                      <p className="flex items-center gap-2 font-display text-[1.2rem] font-bold"><ServiceIcon name="Sprout" className="h-5 w-5 text-ember-ink" /> Fertilization</p>
                      <Choice name="issues" legend="What are you seeing in the lawn?" hint="Optional, choose any" options={LAWN_ISSUES} value={d.issues} onChange={set('issues')} multiple cols="grid-cols-2 sm:grid-cols-3" />
                    </div>
                  )}
                  {has(d, 'aeration-topdressing') && (
                    <div className="grid gap-6 border-l-4 border-ember pl-5">
                      <p className="flex items-center gap-2 font-display text-[1.2rem] font-bold"><ServiceIcon name="CircleDot" className="h-5 w-5 text-ember-ink" /> Aeration</p>
                      <Choice name="topdress" legend="Aeration only, or with top-dressing?" options={TOPDRESS} value={d.topdress} onChange={set('topdress')} error={errors.topdress} cols="sm:grid-cols-3" />
                    </div>
                  )}
                  {has(d, 'shrub-hedge-trimming') && (
                    <div className="grid gap-6 border-l-4 border-ember pl-5">
                      <p className="flex items-center gap-2 font-display text-[1.2rem] font-bold"><ServiceIcon name="TreeDeciduous" className="h-5 w-5 text-ember-ink" /> Shrubs & hedges</p>
                      <Choice name="shrubs" legend="Roughly how many shrubs?" options={SHRUB_COUNT} value={d.shrubs} onChange={set('shrubs')} error={errors.shrubs} cols="sm:grid-cols-3" />
                      <Choice name="crape" legend="Any crape myrtles?" hint="Optional" options={['Yes', 'No']} value={d.crape} onChange={set('crape')} cols="grid-cols-2" />
                    </div>
                  )}
                  {has(d, 'flower-beds-mulch') && (
                    <div className="grid gap-6 border-l-4 border-ember pl-5">
                      <p className="flex items-center gap-2 font-display text-[1.2rem] font-bold"><ServiceIcon name="Flower2" className="h-5 w-5 text-ember-ink" /> Beds & mulch</p>
                      <Choice name="mulch" legend="Mulch preference" hint="Optional" options={MULCH} value={d.mulch} onChange={set('mulch')} cols="grid-cols-2" />
                    </div>
                  )}
                  {has(d, 'seasonal-cleanups') && (
                    <div className="grid gap-6 border-l-4 border-ember pl-5">
                      <p className="flex items-center gap-2 font-display text-[1.2rem] font-bold"><ServiceIcon name="Leaf" className="h-5 w-5 text-ember-ink" /> Cleanups</p>
                      <Choice name="cleanups" legend="Which cleanups?" options={CLEANUPS} value={d.cleanups} onChange={set('cleanups')} error={errors.cleanups} multiple cols="sm:grid-cols-3" />
                    </div>
                  )}
                </>
              )}

              {safeStep === 3 && (
                <>
                  <Choice name="start" legend="When would you like to start?" options={START} value={d.start} onChange={set('start')} error={errors.start} />
                  <Field id="date" label="Preferred first visit" optional error={errors.date} hint="We’ll confirm the exact day based on your route.">
                    <input type="date" min={todayISO()} value={d.date} onChange={setInput('date')} {...inputProps('date', errors.date, 'hint')} />
                  </Field>
                  <Choice name="walk" legend="The walk-through" options={WALK} value={d.walk} onChange={set('walk')} error={errors.walk} />
                </>
              )}

              {safeStep === 4 && (
                <>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="name" label="Full name" error={errors.name}>
                      <input autoComplete="name" value={d.name} onChange={setInput('name')} {...inputProps('name', errors.name)} />
                    </Field>
                    <Field id="phone" label="Mobile phone" error={errors.phone}>
                      <input type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(682) 555-0123" value={d.phone} onChange={setInput('phone', formatPhone)} {...inputProps('phone', errors.phone)} />
                    </Field>
                  </div>
                  <Field id="email" label="Email" error={errors.email}>
                    <input type="email" autoComplete="email" placeholder="you@example.com" value={d.email} onChange={setInput('email')} {...inputProps('email', errors.email)} />
                  </Field>
                  <div className="grid gap-6 sm:grid-cols-[1fr_9rem]">
                    <Field id="address" label="Property street address" error={errors.address}>
                      <input autoComplete="street-address" placeholder="1234 Example Dr" value={d.address} onChange={setInput('address')} {...inputProps('address', errors.address)} />
                    </Field>
                    <Field id="zip" label="ZIP" error={errors.zip}>
                      <input inputMode="numeric" autoComplete="postal-code" maxLength={5} value={d.zip} onChange={setInput('zip', (v) => v.replace(/\D/g, '').slice(0, 5))} {...inputProps('zip', errors.zip)} />
                    </Field>
                  </div>
                  {/^\d{5}$/.test(d.zip) && !ZIPS.has(d.zip) && (
                    <p className="border-l-4 border-sage bg-caliche/50 p-4 text-[0.94rem]">
                      {d.zip} is outside our listed areas. Send the request anyway and we’ll confirm whether we can cover it.
                    </p>
                  )}
                  <Choice name="contactBy" legend="Best way to reach you" options={CONTACT_BY} value={d.contactBy} onChange={set('contactBy')} cols="grid-cols-3" />
                  <Field id="notes" label="Gate codes, pets or anything else" optional>
                    <textarea rows={4} value={d.notes} onChange={setInput('notes')} {...inputProps('notes')} />
                  </Field>
                  <div data-field="consent">
                    <label className="flex cursor-pointer items-start gap-3 text-[0.96rem]">
                      <input
                        type="checkbox"
                        checked={d.consent}
                        onChange={setInput('consent')}
                        aria-invalid={errors.consent ? 'true' : undefined}
                        aria-describedby={errors.consent ? 'consent-err' : undefined}
                        className="mt-1 h-5 w-5 shrink-0 accent-[#F26A2E]"
                      />
                      <span>
                        Tanya M may contact me by phone, text or email about this quote. See the <Link to="/privacy" className="link">privacy policy</Link>.
                      </span>
                    </label>
                    <Err id="consent-err" msg={errors.consent} />
                  </div>
                </>
              )}
            </div>

            {status === 'error' && serverError && (
              <div role="alert" className="mt-8 flex items-start gap-3 border-l-4 border-error bg-[#FBEDEA] p-4 text-[0.95rem] text-error">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  {serverError} You can also call <a href={site.phoneHref} className="font-semibold underline">{site.phoneDisplay}</a>.
                </span>
              </div>
            )}

            <div className="perf my-8" aria-hidden="true" />
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              {safeStep > 0 ? (
                <button type="button" onClick={back} className="btn btn-line" disabled={status === 'sending'}>
                  <ArrowLeft aria-hidden="true" /> Back
                </button>
              ) : (
                <span />
              )}
              {safeStep < STEPS.length - 1 ? (
                <button type="submit" className="btn btn-ink">
                  Continue to {STEPS[safeStep + 1].title.toLowerCase()} <ArrowRight className="arrow" aria-hidden="true" />
                </button>
              ) : (
                <button type="submit" className="btn btn-ember" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <Spinner label="Sending your request" /> Sending…
                    </>
                  ) : (
                    <>
                      Send my quote request <ArrowRight className="arrow" aria-hidden="true" />
                    </>
                  )}
                </button>
              )}
            </div>
            {slow && <p className="mt-4 text-right text-[0.88rem] text-sage" role="status">Still sending. Our server can take a moment to wake up…</p>}
          </div>
        </form>

        <aside className="lg:col-span-5" aria-label="Quote summary">
          <div className="grid gap-4 lg:sticky lg:top-28">
            <Summary d={d} step={safeStep} />
            <a href={site.phoneHref} className="ticket flex items-center gap-4 bg-paper p-5 hover:bg-caliche/60">
              <span className="ticket-sm grid h-11 w-11 shrink-0 place-items-center bg-ember text-ink">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[0.94rem]">
                <span className="block font-semibold">Prefer to talk it through?</span>
                <span className="text-sage">Call or text {site.phoneDisplay}</span>
              </span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
