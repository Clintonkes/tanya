import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import NotFound from './NotFound';
import { PageHero } from '@/components/ui';
import { postBySlug, posts } from '@/data/content';
import { services } from '@/data/services';
import { formatDate } from '@/lib/date';
import { absoluteImage } from '@/lib/img';
import { absoluteUrl, SITE_URL } from '@/lib/paths';
import { site } from '@/config/site';

function Block({ b }) {
  switch (b.t) {
    case 'h2':
      return <h2>{b.text}</h2>;
    case 'ul':
      return <ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case 'ol':
      return <ol>{b.items.map((x) => <li key={x}>{x}</li>)}</ol>;
    case 'blockquote':
      return <blockquote>{b.text}</blockquote>;
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={c} scope="row">{c}</th> : <td key={`${i}-${c}`}>{c}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <p>{b.text}</p>;
  }
}

/** Related services per post, shown in the article sidebar. */
const RELATED = {
  'scalping-bermuda-north-texas': ['seasonal-cleanups', 'mowing-edging', 'fertilization-programs'],
  'watering-lawns-fort-worth-summer': ['aeration-topdressing', 'flower-beds-mulch', 'mowing-edging'],
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  if (!post) return <NotFound />;
  const other = posts.find((p) => p.slug !== post.slug);
  const img = absoluteImage(post.image);
  const related = (RELATED[post.slug] || []).map((s) => services.find((x) => x.slug === s)).filter(Boolean);

  return (
    <>
      <Seo
        title={post.title}
        description={post.dek}
        type="article"
        image={img}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.dek,
          image: img,
          datePublished: post.date,
          dateModified: post.date,
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          author: { '@type': 'Organization', name: site.name, url: `${SITE_URL}/` },
          publisher: { '@id': `${SITE_URL}/#business` },
        }}
      />
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Field notes', href: '/blog' }, { label: post.tag }]}
        tag={`Field note · ${post.tag}`}
        title={post.title}
        aside={
          <dl className="grid gap-2 text-[0.95rem] text-caliche">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-ember" aria-hidden="true" />
              <dt className="sr-only">Published</dt>
              <dd><time dateTime={post.date}>{formatDate(post.date)}</time></dd>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-ember" aria-hidden="true" />
              <dt className="sr-only">Reading time</dt>
              <dd>{post.read}</dd>
            </div>
          </dl>
        }
      />

      <article className="frame -mt-14 pb-16">
        <div className="ticket-lg relative mx-auto aspect-[21/9] max-w-5xl overflow-hidden shadow-xl">
          <Img src={post.image} alt={post.alt} priority sizes="(min-width:1024px) 64rem, 100vw" className="h-full w-full" />
        </div>
        <div className="mx-auto mt-14 grid max-w-5xl gap-12 lg:grid-cols-[1fr_16rem]">
          <div>
            <p className="max-w-prose font-display text-[1.4rem] font-medium leading-snug">{post.dek}</p>
            <div className="swath-rule my-10 max-w-prose" aria-hidden="true" />
            <div className="prose-tm">
              {post.body.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </div>
            <p className="mt-12 max-w-prose border-t border-rule pt-6 text-[0.9rem] text-sage">
              General guidance for North Texas warm-season lawns. Every yard is different, so <Link to="/contact" className="link">ask us</Link> about yours.
            </p>
          </div>
          <aside aria-label="Related" className="grid content-start gap-4 lg:sticky lg:top-28 lg:self-start">
            <div className="ticket bg-paper p-6">
              <p className="tag">Related services</p>
              <ul className="mt-4 grid gap-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="flex items-center justify-between gap-3 py-1 font-semibold hover:text-ember-ink">
                      {s.name} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ticket on-ink bg-ink p-6 text-bone">
              <p className="font-display text-[1.15rem] font-bold">Rather we handled it?</p>
              <p className="mt-1 text-[0.92rem] text-caliche">Get a written quote in one business day.</p>
              <Link to="/quote" className="btn btn-ember btn-sm mt-4">Get a quote</Link>
            </div>
          </aside>
        </div>
      </article>

      <nav aria-label="More field notes" className="border-t border-rule bg-paper">
        <div className="frame flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/blog" className="btn btn-line">
            <ArrowLeft aria-hidden="true" /> All field notes
          </Link>
          {other && (
            <Link to={`/blog/${other.slug}`} className="group text-right">
              <span className="block text-[0.75rem] font-semibold uppercase tracking-tag text-sage">Read next</span>
              <span className="mt-1 inline-flex items-center gap-2 font-display text-[1.3rem] font-bold group-hover:text-ember-ink">
                {other.title} <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
