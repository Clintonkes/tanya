import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Check, Clock, Mail, MapPin, MessageSquare, Navigation, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import { Placeholder, Spinner } from '@/components/ui';
import { site } from '@/config/site';
import { useOpenNow } from '@/lib/hooks';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required } from '@/lib/validate';

const REASONS = ['A question before booking', 'I’m already a client', 'Feedback on a visit', 'HOA or property manager', 'Something else'];
const MIN = site.formSettings.minMessageLength;
const blank = { name: '', email: '', phone: '', reason: '', message: '', website: '' };

function validate(f) {
  const e = {};
  if (!required(f.name)) e.name = 'Enter your name.';
  if (!isEmail(f.email)) e.email = 'Enter a valid email so we can reply.';
  if (f.phone && !isPhone(f.phone)) e.phone = 'Enter a 10-digit US number, or leave it blank.';
  if (!f.reason) e.reason = 'Choose what this is about.';
  if (f.message.trim().length < MIN) e.message = `Write at least ${MIN} characters so we can help.`;
  return e;
}

/** Ticket-cut panel that stands in for an embedded map until one is added. */
function MapPlaceholder() {
  const a = site.address;
  const q = encodeURIComponent(`${a.street}, ${a.city}, ${a.region} ${a.postal}`);
  return (
    <figure className="ticket relative overflow-hidden bg-ink text-bone">
      <svg viewBox="0 0 600 340" className="block h-auto w-full" aria-hidden="true">
        <rect width="600" height="340" fill="#1B2B23" />
        {/* streets */}
        <g stroke="#33463B" strokeWidth="14" fill="none" strokeLinecap="square">
          <path d="M-10 90 C120 110 260 60 610 120" />
          <path d="M-10 250 L610 210" />
          <path d="M180 -10 L230 350" />
          <path d="M420 -10 C400 120 460 240 440 350" />
        </g>
        <g stroke="#22332A" strokeWidth="6" fill="none">
          <path d="M-10 170 L610 165" />
          <path d="M320 -10 L330 350" />
          <path d="M60 -10 L90 350" />
          <path d="M520 -10 L540 350" />
        </g>
        {/* lake hint, top left */}
        <path d="M-10 -10 H140 C120 30 60 50 -10 40 Z" fill="#26413A" />
        {/* pin */}
        <g transform="translate(325 168)">
          <circle r="34" fill="#F26A2E" fillOpacity="0.18" />
          <circle r="18" fill="#F26A2E" />
          <circle r="6" fill="#13201A" />
        </g>
      </svg>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 p-5">
        <span className="text-[0.86rem] text-caliche">
          Map preview <Placeholder className="ml-2">Swap for embedded map</Placeholder>
        </span>
        <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="btn btn-ember btn-sm">
          <Navigation aria-hidden="true" /> Open in Maps<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}

export default function Contact() {
  const [f, setF] = useState(blank);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [slow, setSlow] = useState(false);
  const doneRef = useRef(null);
  const { open, today } = useOpenNow(site.hours, site.timeZone);
  const a = site.address;

  const set = (k, fmt) => (e) => {
    const v = fmt ? fmt(e.target.value) : e.target.value;
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const aria = (k, hint) => ({
    id: `c-${k}`,
    name: k,
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `c-${k}-err` : hint ? `c-${k}-hint` : undefined,
    className: 'input',
  });
  const Err = ({ k }) =>
    errors[k] ? (
      <p id={`c-${k}-err`} className="field-error">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {errors[k]}
      </p>
    ) : null;

  const submit = async (ev) => {
    ev.preventDefault();
    if (f.website) return; // honeypot: bots fill hidden fields
    const e = validate(f);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    const timer = setTimeout(() => setSlow(true), site.formSettings.slowNoticeMs);
    try {
      await submitForm('contact', {
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone || null,
        subject: f.reason,
        message: f.message.trim(),
      });
      setStatus('done');
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch (err) {
      setServerError(err.message);
      setStatus('error');
    } finally {
      clearTimeout(timer);
      setSlow(false);
    }
  };

  const channels = [
    { icon: Phone, label: 'Call', value: site.phoneDisplay, href: site.phoneHref, note: open ? 'Open now' : 'Leave a voicemail, we call back' },
    { icon: MessageSquare, label: 'Text', value: site.phoneDisplay, href: `sms:${site.phoneHref.replace('tel:', '')}`, note: 'Photos of the yard welcome' },
    { icon: Mail, label: 'Email', value: site.email, href: site.emailHref, note: 'Reply within one business day' },
  ];

  return (
    <>
      <Seo
        title="Contact Us"
        description={`Call, text or email Tanya M LLC in northwest Fort Worth. ${site.phoneDisplay}, ${site.email}, ${a.street}, ${a.city}, ${a.region} ${a.postal}.`}
      />

      {/* Contact is a directory first, form second: big tap targets across the top. */}
      <section aria-labelledby="contact-title" className="on-ink relative -mt-[var(--header-h)] bg-ink pt-[calc(var(--header-h)+3.5rem)] text-bone">
        <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="frame relative">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="tag">Contact</p>
              <h1 id="contact-title" className="mt-5 text-mega font-extrabold">Talk to a person.</h1>
            </div>
            <p className="text-[1.1rem] text-caliche lg:col-span-4 lg:col-start-9">
              A quick question, a schedule change or feedback on a visit. For a price on new work, the{' '}
              <Link to="/quote" className="link">quote form</Link> is faster.
            </p>
          </div>
          <ul className="relative mt-12 grid translate-y-10 gap-3 md:grid-cols-3">
            {channels.map(({ icon: Icon, label, value, href, note }) => (
              <li key={label}>
                <a href={href} className="ticket group flex h-full items-center gap-5 bg-bone p-6 text-ink transition-colors hover:bg-ember">
                  <span className="ticket-sm grid h-14 w-14 shrink-0 place-items-center bg-ink text-ember transition-colors group-hover:text-bone">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.75rem] font-semibold uppercase tracking-tag text-sage group-hover:text-ink">{label}</span>
                    <span className="block break-words font-display text-[1.25rem] font-bold leading-tight">{value}</span>
                    <span className="mt-0.5 block text-[0.85rem] text-sage group-hover:text-ink">{note}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="frame grid gap-12 pb-20 pt-24 lg:grid-cols-12">
        {/* Details column */}
        <div className="grid content-start gap-6 lg:col-span-5">
          <MapPlaceholder />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div className="ticket bg-paper p-6">
              <p className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-tag text-sage">
                <MapPin className="h-4 w-4 text-ember-ink" aria-hidden="true" /> Shop
              </p>
              <address className="mt-3 not-italic">
                <span className="font-display text-[1.15rem] font-bold">{site.legalName}</span>
                <br />
                {a.street}
                <br />
                {a.city}, {a.region} {a.postal}
              </address>
              <p className="mt-3 text-[0.86rem] text-sage">Office only. Please call before visiting.</p>
            </div>
            <div className="ticket bg-paper p-6">
              <p className="flex items-center justify-between gap-2 text-[0.75rem] font-semibold uppercase tracking-tag text-sage">
                <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-ember-ink" aria-hidden="true" /> Hours</span>
                <span className={`ticket-sm whitespace-nowrap px-2 py-0.5 text-[0.68rem] ${open ? 'bg-ember text-ink' : 'bg-caliche text-ink'}`}>{open ? 'Open now' : 'Closed now'}</span>
              </p>
              <dl className="mt-3 grid gap-1.5 text-[0.94rem]">
                {site.hours.map((h) => (
                  <div key={h.label} className={`flex justify-between gap-3 ${today?.label === h.label ? 'font-semibold' : ''}`}>
                    <dt>{h.short}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
              </dl>
              <Placeholder className="mt-3 text-sage">Confirm hours</Placeholder>
            </div>
          </div>
        </div>

        {/* Short form */}
        <div className="lg:col-span-7">
          {status === 'done' ? (
            <div className="ticket bg-paper p-8 sm:p-12" role="status">
              <span className="ticket-sm grid h-14 w-14 place-items-center bg-ember text-ink" aria-hidden="true">
                <Check className="h-7 w-7" strokeWidth={2.5} />
              </span>
              <h2 ref={doneRef} tabIndex={-1} className="mt-6 text-big font-extrabold outline-none">Message sent. Thank you, {f.name.trim().split(' ')[0]}.</h2>
              <p className="mt-4 max-w-lg text-sage">
                {site.formSettings.replyPromise} We’ll reply to <span className="font-semibold text-ink">{f.email}</span>.
              </p>
              <div className="perf my-8" aria-hidden="true" />
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setF(blank);
                    setStatus('idle');
                  }}
                  className="btn btn-line"
                >
                  Send another message
                </button>
                <Link to="/faq" className="btn btn-ink">Browse the FAQ</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="ticket bg-paper p-6 sm:p-10" aria-labelledby="form-title">
              <h2 id="form-title" className="text-big font-extrabold">Send a message</h2>
              <p className="mt-2 text-sage">Four fields. A real reply.</p>
              <div className="swath-rule my-7" aria-hidden="true" />

              <div className="grid gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="field-label">Name</label>
                    <input autoComplete="name" value={f.name} onChange={set('name')} {...aria('name')} />
                    <Err k="name" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="field-label">Email</label>
                    <input type="email" autoComplete="email" value={f.email} onChange={set('email')} {...aria('email')} />
                    <Err k="email" />
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-reason" className="field-label">What’s it about?</label>
                    <select value={f.reason} onChange={set('reason')} {...aria('reason')}>
                      <option value="">Choose one…</option>
                      {REASONS.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                    <Err k="reason" />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="field-label">
                      Phone <span className="font-normal text-sage">Optional</span>
                    </label>
                    <input type="tel" inputMode="tel" autoComplete="tel-national" value={f.phone} onChange={set('phone', formatPhone)} {...aria('phone')} />
                    <Err k="phone" />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-message" className="field-label">Message</label>
                  <textarea rows={6} value={f.message} onChange={set('message')} {...aria('message', true)} />
                  {!errors.message && (
                    <p id="c-message-hint" className="field-hint flex justify-between">
                      <span>Existing clients: include your street name.</span>
                      <span className="tabular-nums" aria-hidden="true">{f.message.trim().length}/{MIN}+</span>
                    </p>
                  )}
                  <Err k="message" />
                </div>
                {/* Honeypot, hidden from people and assistive tech. */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="c-website">Website</label>
                  <input id="c-website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} />
                </div>
              </div>

              {status === 'error' && serverError && (
                <div role="alert" className="mt-6 flex items-start gap-3 border-l-4 border-error bg-[#FBEDEA] p-4 text-[0.95rem] text-error">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.86rem] text-sage">
                  By sending, you agree to our <Link to="/privacy" className="link">privacy policy</Link>.
                </p>
                <button type="submit" className="btn btn-ink" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <Spinner label="Sending message" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <ArrowRight className="arrow" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
              {slow && <p className="mt-3 text-right text-[0.86rem] text-sage" role="status">Still sending, one moment…</p>}
            </form>
          )}
        </div>
      </div>
    </>
  );
}
