import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, FileCheck2, Landmark, ShieldCheck } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Mark } from '@/components/Logo';
import { CtaBand, PageHero, Placeholder, Reveal, SectionHead } from '@/components/ui';
import { site } from '@/config/site';
import { photos, values } from '@/data/content';

const TEAM = [
  { role: 'Owner', name: '[Owner name]', text: 'Walks every new property, writes every quote and is the person you call if anything isn’t right.' },
  { role: 'Crew lead', name: '[Crew lead name]', text: 'Runs the daily routes, sets mowing heights for each lawn and writes the visit notes you receive.' },
  { role: 'Field crew', name: '[Crew members]', text: 'Mowing, edging, trimming and bed work, on the same routes each week so they know each property.' },
];

const CREDENTIALS = [
  { icon: Landmark, title: 'Texas limited liability company', text: `${site.legalName}, registered in Texas.`, ph: 'Confirm filing' },
  { icon: ShieldCheck, title: 'General liability insurance', text: 'Certificate of insurance available on request.', ph: 'Confirm carrier' },
  { icon: FileCheck2, title: 'TDA applicator license', text: 'Covers herbicide and pre-emergent applications for hire in Texas.', ph: 'Confirm license no.' },
  { icon: BadgeCheck, title: 'Written satisfaction guarantee', text: 'Tell us within 48 hours and we come back and fix it.', ph: 'Confirm terms' },
];

export default function About() {
  return (
    <>
      <Seo title="About Us" description="Tanya M LLC is a northwest Fort Worth lawn care company focused on North Texas grass, written quotes and the same crew every week." />
      <PageHero
        tag="About Tanya M"
        title="A Fort Worth lawn company that sweats the details."
        lede="Small enough that the owner walks your yard. Organized enough that you get a written quote, a set service day and a note after every visit."
      />

      {/* Story: split with stacked photos */}
      <section aria-labelledby="story-title" className="frame grid gap-14 py-20 sm:py-24 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <Reveal className="ticket-lg relative aspect-[4/5] overflow-hidden">
            <Img src={photos.consult.src} alt={photos.consult.alt} sizes="(min-width:1024px) 40vw, 100vw" className="h-full w-full" />
          </Reveal>
          <Reveal delay={120} className="ticket absolute -bottom-10 -right-2 hidden w-[52%] overflow-hidden border-[6px] border-bone shadow-xl sm:block lg:-right-10">
            <Img src={photos.fenceTrim.src} alt={photos.fenceTrim.alt} sizes="25vw" className="aspect-[4/3] w-full" />
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="tag">Our story</p>
          <h2 id="story-title" className="mt-4 text-big font-extrabold">Built for how lawns actually grow here.</h2>
          <div className="prose-tm mt-8">
            <p>
              North Texas is hard on lawns. Clay that cracks in August and floods in May. Bermuda that wants to be cut low and often, and St. Augustine that wants to be left
              tall. Summers that run from May to October, and the occasional hard freeze that shows which shrubs were pruned at the wrong time.
            </p>
            <p>
              Tanya M LLC was set up to do lawn care that respects all of that. Every lawn gets the mowing height its grass needs. Feeding is timed to green-up, not the first warm
              weekend. Watering advice works within Fort Worth’s rules. And the edges are finished by hand, every visit.
            </p>
            <p>
              We work from {site.address.street} in northwest Fort Worth and keep our routes close to home. Shorter drives mean more time on your lawn and a crew that is
              never far away when a storm comes through.
            </p>
          </div>
          <p className="mt-6 text-[0.88rem] text-sage">
            <Placeholder>Owner to add</Placeholder> The year the company started, how it began, and a sentence in the owner’s own words.
          </p>
        </div>
      </section>

      {/* Values: ink band, 2×2 tickets */}
      <section aria-labelledby="values-title" className="on-ink relative mt-10 overflow-hidden bg-ink py-20 text-bone sm:py-28">
        <div className="swath pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="frame relative grid gap-12 lg:grid-cols-12">
          <SectionHead dark id="values-title" tag="What we believe" title="Four rules we work by." className="lg:col-span-4" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 70} className="ticket bg-moss p-8">
                <span className="font-display text-[2.6rem] font-extrabold leading-none text-ember">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 text-[1.35rem] font-bold">{v.title}</h3>
                <p className="mt-3 text-caliche">{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="team-title" className="frame py-20 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead id="team-title" tag="The team" title="Who you’ll deal with." />
          <p className="text-[0.88rem] text-sage">
            Names and photos to be added. <Placeholder>Placeholder</Placeholder>
          </p>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {TEAM.map((t, i) => (
            <Reveal as="li" key={t.role} delay={i * 80} className="ticket flex flex-col bg-paper">
              <div className="swath-bone grid aspect-[5/4] place-items-center bg-caliche">
                <Mark className="h-16 w-16 opacity-90" tone={i === 0 ? 'ember' : 'ink'} />
              </div>
              <div className="p-7">
                <p className="text-[0.75rem] font-semibold uppercase tracking-tag text-ember-ink">{t.role}</p>
                <h3 className="mt-2 text-[1.35rem] font-bold">{t.name}</h3>
                <p className="mt-3 text-[0.96rem] text-sage">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Credentials */}
      <section aria-labelledby="cred-title" className="border-t border-rule bg-paper py-20 sm:py-24">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="cred-title" tag="Credentials" title="Covered, licensed, in writing." titleClass="text-big font-extrabold" />
            <p className="mt-5 text-sage">Ask for copies of any of these before we start. We are glad to send them.</p>
            <Link to="/contact" className="link mt-6 inline-block">Request documents</Link>
          </div>
          <ul className="grid gap-px bg-rule sm:grid-cols-2 lg:col-span-8">
            {CREDENTIALS.map(({ icon: Icon, title, text, ph }) => (
              <li key={title} className="flex gap-4 bg-paper p-7">
                <span className="ticket-sm grid h-12 w-12 shrink-0 place-items-center bg-ink text-ember">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-[1.2rem] font-bold">{title}</span>
                  <span className="mt-1 block text-[0.95rem] text-sage">{text}</span>
                  <Placeholder className="mt-3 text-sage">{ph}</Placeholder>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Meet us on your lawn."
        text="The first walk-through is free and takes about twenty minutes."
        primary={{ label: 'Book a walk-through', href: '/quote' }}
      />
      <div className="frame -mt-10 pb-16 text-center">
        <Link to="/service-areas" className="inline-flex items-center gap-2 font-semibold hover:text-ember-ink">
          See where we work <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
