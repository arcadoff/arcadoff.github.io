'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { games } from '@/data/games';
import GameCard from './GameCard';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'On Google Play' },
  { id: 'soon', label: 'Coming soon' },
] as const;

export default function Games() {
  const [f, setF] = useState<(typeof filters)[number]['id']>('all');
  const list = games.filter((g) => f === 'all' || (f === 'live' ? g.live : !g.live));
  return (
    <section id="games" className="section">
      <div className="wrap">
        <motion.h2 className="h2" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>Games</motion.h2>
        <div className="chips" role="tablist" aria-label="Filter games">
          {filters.map((x) => (
            <button key={x.id} role="tab" aria-selected={f === x.id} className={`chip ${f === x.id ? 'on' : ''}`} onClick={() => setF(x.id)}>
              {f === x.id && <motion.span layoutId="chip-bg" className="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="chip-t">{x.label}</span>
            </button>
          ))}
        </div>
        <ul className="grid">
          <AnimatePresence mode="popLayout">
            {list.map((g, i) => (<GameCard key={g.slug} g={g} i={i} />))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
