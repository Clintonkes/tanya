import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import Lightbox from '@/components/Lightbox';
import { CtaBand, PageHero, Placeholder } from '@/components/ui';
import { gallery, galleryCategories } from '@/data/content';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const counts = useMemo(() => Object.fromEntries(galleryCategories.map((c) => [c, c === 'All' ? gallery.length : gallery.filter((g) => g.category === c).length])), []);

  return (
    <>
      <Seo title="Our Work" description="Lawns, shrubs, beds and cleanups: a gallery of the finish Tanya M LLC brings to yards across northwest Fort Worth." />
      <PageHero
        tag="Gallery"
        title="The finish, up close."
        lede="Clean stripes, sharp edges, shaped shrubs and tidy beds: the standard we work to on every visit."
        aside={
          <p className="mt-5 text-[0.86rem] text-caliche">
            Representative photos for now. <Placeholder>Replace with own job photos</Placeholder>
          </p>
        }
      />

      <section aria-label="Photo gallery" className="frame py-16 sm:py-20">
        {/* Filter: a row of ticket tabs. */}
        <div role="group" aria-label="Filter photos by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {galleryCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`btn btn-sm shrink-0 ${filter === c ? 'btn-ink' : 'btn-line'}`}
            >
              {c}
              <span className={`text-[0.78rem] tabular-nums ${filter === c ? 'text-ember' : 'text-sage'}`}>{counts[c]}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {items.length} photo{items.length === 1 ? '' : 's'}
          {filter === 'All' ? '' : ` in ${filter}`}
        </p>

        <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((g, i) => (
            <li key={g.id} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(i)}
                className="ticket group relative block w-full overflow-hidden text-left"
                aria-label={`Open photo: ${g.title}`}
              >
                <Img
                  src={g.src}
                  alt={g.alt}
                  sizes="(min-width:1024px) 31vw, (min-width:640px) 47vw, 100vw"
                  className={`w-full transition-transform duration-700 group-hover:scale-[1.04] ${i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-5 pt-20 text-bone">
                  <span>
                    <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-caliche">{g.category}</span>
                    <span className="mt-1 block font-display text-[1.15rem] font-bold">{g.title}</span>
                  </span>
                  <span className="ticket-sm grid h-10 w-10 shrink-0 place-items-center bg-ember text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {active !== null && <Lightbox items={items} index={active} onClose={() => setActive(null)} onIndex={setActive} />}

      <CtaBand title="Want your yard to look like this?" text="Every property starts with a free walk-through and a written quote." />
    </>
  );
}
