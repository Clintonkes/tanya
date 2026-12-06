import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone, Quote as QuoteIcon } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { AccordionItem, CtaBand, Placeholder, Reveal, SectionHead, ServiceIcon, TrustBar } from '@/components/ui';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { faqGroups, gallery, lawnYear, photos, process, testimonials } from '@/data/content';
import { useOpenNow } from '@/lib/hooks';

function Hero() {
  const { open } = useOpenNow(site.hours, site.timeZone);
  return (
    <section aria-labelledby="hero-title" className="on-ink relative -mt-[var(--header-h)] overflow-hidden bg-ink text-bone cut-diag">
      <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
      {/* Photo: diagonal left edge on large screens. */}
      <div className="relative h-[46vh] min-h-[300px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[50%]">
        <Img src={photos.hero.src} alt={photos.hero.alt} priority sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full lg:cut-diag-l" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/10 to-ink lg:hidden" aria-hidden="true" />
      </div>

      <div className="frame relative grid pb-[calc(7vw+4rem)] lg:min-h-[94vh] lg:grid-cols-12 lg:items-center lg:pt-[var(--header-h)]">
        <div className="-mt-24 lg:col-span-6 lg:mt-0 lg:pr-6">
          <p className="tag">Lawn care · Northwest Fort Worth</p>
          <h1 id="hero-title" className="mt-6 text-[clamp(2.75rem,5.6vw,5.9rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Sharp lawns, through every <span className="relative whitespace-nowrap text-ember">Texas&nbsp;summer.</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-[1.14rem] leading-relaxed text-caliche">
            Weekly mowing, feeding, aeration and bed care for homes around Eagle Mountain, Saginaw and Lake Worth, with heights, timing and water use planned for North Texas
            grass.
          </p>
          <div className="mt-9 flex flex-col gap-3 xs:flex-row">
            <Link to="/quote" className="btn btn-ember">
              Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn btn-line">
              See services
            </Link>
          </div>
          <a href={site.phoneHref} className="mt-8 inline-flex items-center gap-3 text-[0.95rem] text-caliche hover:text-bone">
            <span className="ticket-sm grid h-10 w-10 place-items-center bg-moss text-ember">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.12em]">{open ? 'Open now: call or text' : 'Call or text'}</span>
              <span className="font-semibold text-bone">{site.phoneDisplay}</span>
            </span>
          </a>
        </div>

        {/* Signature element: a sample visit note, written like a service ticket. */}
        <div className="relative mt-12 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end lg:pb-8">
          <div className="ticket ml-auto max-w-sm bg-bone p-6 text-ink shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="text-[0.7rem] font-semibold uppercase tracking-tag text-sage">Visit note · sample</p>
              <span className="swath-ember h-2.5 w-12" aria-hidden="true" />
            </div>
            <p className="mt-3 font-display text-[1.35rem] font-bold leading-tight">Weekly mow, St. Augustine front and back</p>
            <div className="perf my-4" aria-hidden="true" />
            <ul className="grid gap-1.5 text-[0.92rem]">
              <li className="flex justify-between gap-3"><span className="text-sage">Cut height</span><span className="font-semibold">3½ in</span></li>
              <li className="flex justify-between gap-3"><span className="text-sage">Pattern</span><span className="font-semibold">Diagonal, rotated</span></li>
              <li className="flex justify-between gap-3"><span className="text-sage">Edged</span><span className="font-semibold">Drive, walk, curb</span></li>
              <li className="flex justify-between gap-3"><span className="text-sage">Flagged</span><span className="font-semibold text-ember-ink">Dry patch by AC pad</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section aria-labelledby="services-title" className="frame grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <SectionHead id="services-title" tag="What we do" title="Six services. One crew that knows your yard." lede="Book one, or put them together on a single plan with one service day and one monthly invoice." />
          <Link to="/services" className="btn btn-ink mt-8">
            All services <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <ol className="lg:col-span-8">
        {services.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={i * 40} className="border-t border-rule last:border-b">
            <Link to={`/services/${s.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 sm:grid-cols-[3rem_1fr_9rem_auto] sm:gap-8">
              <span className="font-display text-[0.95rem] font-bold tabular-nums text-ember-ink">{s.no}</span>
              <span>
                <span className="flex items-center gap-3 font-display text-[1.6rem] font-bold leading-tight sm:text-[2rem]">
                  <ServiceIcon name={s.icon} className="hidden h-6 w-6 text-sage sm:block" />
                  <span className="bg-[length:0%_3px] bg-left-bottom bg-no-repeat bg-gradient-to-r from-ember to-ember transition-[background-size] duration-300 group-hover:bg-[length:100%_3px]">{s.name}</span>
                </span>
                <span className="mt-1.5 block max-w-lg text-[0.98rem] text-sage">{s.lede}</span>
              </span>
              <span className="ticket-sm relative hidden aspect-[4/3] overflow-hidden sm:block">
                <Img src={s.image.src} alt="" sizes="160px" className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="ticket-sm grid h-11 w-11 place-items-center bg-caliche transition-colors group-hover:bg-ember" aria-hidden="true">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="on-ink relative overflow-hidden bg-ink py-20 text-bone sm:py-28">
      <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="frame relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHead dark id="process-title" tag="How it works" title="From first call to first cut in about a week." className="lg:col-span-7" />
          <p className="text-caliche lg:col-span-4 lg:col-start-9">Four steps, no pressure and nothing hidden. You see the written quote before anything is scheduled.</p>
        </div>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal as="li" key={p.no} delay={i * 90} className="ticket relative flex flex-col bg-moss p-7">
              <span className="font-display text-[3.5rem] font-extrabold leading-none text-ember">{p.no}</span>
              <div className="perf my-6" aria-hidden="true" />
              <h3 className="text-[1.3rem] font-bold">{p.title}</h3>
              <p className="mt-3 text-[0.97rem] text-caliche">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function LawnYear() {
  return (
    <section aria-labelledby="year-title" className="frame py-20 sm:py-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <SectionHead id="year-title" tag="The North Texas lawn year" title="What your lawn needs, month by month." className="lg:col-span-7" />
        <p className="text-sage lg:col-span-4 lg:col-start-9">
          Warm-season grass has its own calendar. Your plan follows it, so feeding, scalping and aeration happen when they help the lawn, not when a truck happens to be free.
        </p>
      </div>
      <div className="-mx-5 mt-12 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
        <ol className="grid min-w-[60rem] grid-cols-6 gap-px bg-rule">
          {lawnYear.map((m, i) => (
            <li key={m.months} className={`relative p-5 ${i === 3 ? 'bg-ink text-bone' : 'bg-bone'}`}>
              <div className={`h-2 ${i === 3 ? 'swath-ember' : 'swath-rule'}`} aria-hidden="true" />
              <p className={`mt-5 text-[0.75rem] font-semibold uppercase tracking-tag ${i === 3 ? 'text-caliche' : 'text-sage'}`}>{m.months}</p>
              <h3 className="mt-1 text-[1.4rem] font-bold">{m.season}</h3>
              <ul className={`mt-4 grid gap-2 text-[0.9rem] ${i === 3 ? 'text-caliche' : 'text-ink/80'}`}>
                {m.work.map((w) => (
                  <li key={w} className="flex gap-2">
                    <span className="mt-[0.6em] h-1 w-2.5 shrink-0 bg-ember" aria-hidden="true" />
                    {w}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GalleryTeaser() {
  const picks = [gallery[1], gallery[2], gallery[5], gallery[3]];
  return (
    <section aria-labelledby="work-title" className="bg-caliche/50 py-20 sm:py-28">
      <div className="frame">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead id="work-title" tag="Our work" title="Finished, edged and blown clean." />
          <Link to="/gallery" className="btn btn-line shrink-0">
            View the gallery <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid auto-rows-[220px] gap-4 sm:grid-cols-6 lg:auto-rows-[260px]">
          {picks.map((g, i) => (
            <Reveal
              key={g.id}
              delay={i * 70}
              className={`ticket group relative overflow-hidden ${['sm:col-span-4 sm:row-span-2', 'sm:col-span-2', 'sm:col-span-2', 'sm:col-span-6 lg:col-span-6'][i]}`}
            >
              <Img src={g.src} alt={g.alt} sizes="(min-width:640px) 66vw, 100vw" className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 to-transparent p-5 pt-16 text-bone">
                <p className="font-display text-[1.15rem] font-bold">{g.title}</p>
                <span className="shrink-0 text-[0.72rem] uppercase tracking-[0.12em] text-caliche">{g.category}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-[0.84rem] text-sage">Representative photos. Photos of our own finished jobs will replace them. <Placeholder>Owner photos</Placeholder></p>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="frame grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionHead id="reviews-title" tag="Client reviews" title="In their own words." lede="We only publish reviews from real clients, with their permission. Until verified reviews are in, these spaces are clearly marked." />
        <Link to="/testimonials" className="link mt-8 inline-block">Read all reviews</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
        {testimonials.slice(0, 2).map((t, i) => (
          <Reveal as="figure" key={t.id} delay={i * 90} className="ticket relative flex flex-col bg-paper p-8">
            <QuoteIcon className="h-8 w-8 text-ember" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-5 flex-1 font-display text-[1.2rem] font-medium leading-snug text-ink/70">{t.quote}</blockquote>
            <div className="perf my-6" aria-hidden="true" />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[0.9rem]">
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-sage">{t.area} · {t.service}</span>
              </span>
              {t.placeholder && <Placeholder>Placeholder review</Placeholder>}
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FaqTeaser() {
  const picks = [faqGroups[1].items[0], faqGroups[1].items[1], faqGroups[0].items[1], faqGroups[2].items[0]];
  return (
    <section aria-labelledby="faq-title" className="border-t border-rule">
      <div className="frame grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead id="faq-title" tag="Questions" title="Straight answers before you book." />
          <div className="ticket mt-10 bg-ink p-7 text-bone on-ink">
            <p className="font-display text-[1.25rem] font-bold">Still wondering about something?</p>
            <p className="mt-2 text-[0.95rem] text-caliche">Ask the person who will walk your yard.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/contact" className="btn btn-ember btn-sm">Send a question</Link>
              <Link to="/faq" className="btn btn-line btn-sm">Full FAQ</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-rule lg:col-span-7">
          {picks.map((f) => (
            <AccordionItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        description="Tanya M LLC keeps northwest Fort Worth lawns sharp through Texas summers: weekly mowing and edging, fertilization, aeration, shrub trimming, beds and mulch, and seasonal cleanups."
      />
      <Hero />
      <section aria-label="Why clients trust us" className="frame -mt-2 sm:-mt-4">
        <div className="ticket bg-paper">
          <TrustBar />
        </div>
      </section>
      <Services />
      <Process />
      <LawnYear />
      <GalleryTeaser />
      <Reviews />
      <FaqTeaser />
      <CtaBand title="Let’s get your lawn on a schedule." text="Send a few details and you’ll have a written quote within one business day. No pressure, no obligation." />
    </>
  );
}
