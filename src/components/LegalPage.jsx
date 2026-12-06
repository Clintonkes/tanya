import { Link } from 'react-router-dom';
import Seo from './Seo';
import { PageHero, Placeholder } from './ui';
import { formatDate } from '@/lib/date';

/** Shared frame for the privacy and terms pages: contents rail + article. */
export default function LegalPage({ title, seoTitle, description, updated, sections, other }) {
  return (
    <>
      <Seo title={seoTitle} description={description} />
      <PageHero
        tag="Legal"
        title={title}
        aside={
          <p className="flex flex-wrap items-center gap-3 text-[0.95rem] text-caliche">
            Last updated <time dateTime={updated} className="font-semibold text-bone">{formatDate(updated)}</time>
            <Placeholder>Have a qualified professional review before launch</Placeholder>
          </p>
        }
      />
      <div className="frame grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <nav aria-label="On this page" className="lg:col-span-3">
          <div className="ticket bg-paper p-6 lg:sticky lg:top-28">
            <p className="tag">On this page</p>
            <ol className="mt-5 grid gap-2.5 text-[0.93rem]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-3 hover:text-ember-ink">
                    <span className="tabular-nums text-sage">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
            <div className="perf my-5" aria-hidden="true" />
            <Link to={other.href} className="link text-[0.93rem]">{other.label}</Link>
          </div>
        </nav>
        <article className="prose-tm lg:col-span-8 lg:col-start-5">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
