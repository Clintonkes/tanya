import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CtaBand, PageHero, Reveal, SectionHead } from '@/components/ui';
import { site } from '@/config/site';
import { photos, values } from '@/data/content';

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
            <Img src={photos.about.src} alt={photos.about.alt} sizes="(min-width:1024px) 40vw, 100vw" className="h-full w-full" />
          </Reveal>
          <Reveal delay={120} className="ticket absolute -bottom-10 -right-2 hidden w-[52%] overflow-hidden border-[6px] border-bone shadow-xl sm:block lg:-right-10">
            <Img src={photos.aboutInset.src} alt={photos.aboutInset.alt} sizes="25vw" className="aspect-[4/3] w-full" />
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
