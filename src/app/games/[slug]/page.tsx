import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { games, getGame, playUrl, SITE } from '@/data/games';
import Gallery from '@/components/Gallery';
import Reveal from '@/components/Reveal';

export const dynamicParams = false;
export function generateStaticParams() { return games.map((g) => ({ slug: g.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = games.find((x) => x.slug === slug);
  if (!g) return {};
  const img = g.hasFeature ? `/games/${g.slug}/feature.webp` : `/games/${g.slug}/icon.webp`;
  return {
    title: g.title,
    description: g.short,
    alternates: { canonical: `/games/${g.slug}/` },
    openGraph: { type: 'website', title: `${g.title} | Arcadoff`, description: g.short, url: `${SITE}/games/${g.slug}/`, images: [img] },
    twitter: { card: 'summary_large_image', title: `${g.title} | Arcadoff`, description: g.short, images: [img] },
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!games.some((x) => x.slug === slug)) notFound();
  const g = getGame(slug);
  const others = games.filter((x) => x.slug !== g.slug);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: g.title,
    description: g.short,
    url: `${SITE}/games/${g.slug}/`,
    image: `${SITE}/games/${g.slug}/icon.webp`,
    genre: g.genre,
    gamePlatform: 'Android',
    operatingSystem: 'Android',
    applicationCategory: 'Game',
    publisher: { '@type': 'Organization', name: 'Arcadoff', url: SITE },
    ...(g.live ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: playUrl(g) } } : {}),
  };
  return (
    <article className="gp" style={{ ['--accent' as string]: g.accent }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="wrap">
        <Link href="/#games" className="back">All games</Link>
        <header className="gp-head">
          <Reveal className="gp-hero">
            {g.hasFeature ? <img src={`/games/${g.slug}/feature.webp`} alt={`${g.name} feature art`} width={1024} height={500} /> : <span className="card-art-ph" />}
            <span className="scan" aria-hidden="true" />
          </Reveal>
          <Reveal className="gp-meta" delay={0.1}>
            <img className="gp-icon" src={`/games/${g.slug}/icon.webp`} alt={`${g.name} icon`} width={96} height={96} />
            <div className="gp-tt">
              <h1 className="gp-h">{g.title}</h1>
              <p className="gp-short">{g.short}</p>
            </div>
            {g.live ? (
              <a className="btn btn-primary" href={playUrl(g)} target="_blank" rel="noopener">Get it on Google Play</a>
            ) : (
              <span className="btn btn-soon" aria-disabled="true">Coming soon</span>
            )}
          </Reveal>
        </header>
        <div className="gp-body">
          <Reveal className="gp-desc">
            {g.blocks.map((b, i) => b.h ? <h2 key={i} className="gp-h2">{b.h}</h2> : b.ul ? <ul key={i} className="gp-ul">{b.ul.map((t, k) => <li key={k}>{t}</li>)}</ul> : <p key={i}>{b.p}</p>)}
          </Reveal>
        </div>
        {g.shots.length > 0 && (<><h2 className="h2 gp-sec">Screenshots</h2><Gallery g={g} /></>)}
        <h2 className="h2 gp-sec">More games</h2>
        <ul className="more">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/games/${o.slug}/`} className="more-i" style={{ ['--accent' as string]: o.accent }}>
                <img src={`/games/${o.slug}/icon.webp`} alt="" width={56} height={56} loading="lazy" />
                <span>{o.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="gp-priv"><a href={g.privacy} target="_blank" rel="noopener">Privacy policy</a></p>
      </div>
    </article>
  );
}
