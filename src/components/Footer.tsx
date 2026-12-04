import Link from 'next/link';
import { EMAIL, YOUTUBE, games } from '@/data/games';
import { Mark } from './Logo';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand"><Mark size={32} /><span className="nav-word">ARCADOFF</span></div>
        <nav className="foot-col" aria-label="Games">
          {games.filter((g) => g.live).map((g) => (<Link key={g.slug} href={`/games/${g.slug}/`}>{g.name}</Link>))}
        </nav>
        <nav className="foot-col" aria-label="Links">
          <a href={YOUTUBE} target="_blank" rel="noopener">YouTube</a>
          <a href={`mailto:${EMAIL}`}>Contact</a>
          <a href="https://lucky6400.github.io/ashbreak-privacy/" target="_blank" rel="noopener">Privacy policies</a>
        </nav>
      </div>
      <div className="wrap foot-copy">© {new Date().getFullYear()} Arcadoff. Google Play is a trademark of Google LLC.</div>
    </footer>
  );
}
