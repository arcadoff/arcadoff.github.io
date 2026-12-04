'use client';
import { motion } from 'motion/react';
import { EMAIL, YOUTUBE, games } from '@/data/games';

const rise = { initial: { opacity: 0, y: 36 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] as const } };

function Count({ to }: { to: number }) {
  return <motion.span initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 300, damping: 16 }}>{to}</motion.span>;
}

export function Stats() {
  const items = [
    { n: games.length, l: 'Games' },
    { n: games.filter((g) => g.live).length, l: 'On Google Play' },
    { n: 0, l: 'Internet needed' },
    { n: 0, l: 'Cost to play' },
  ];
  return (
    <section className="section stats">
      <div className="wrap">
        <ul className="stat-row">
          {items.map((s, i) => (
            <motion.li key={s.l} className="stat" {...rise} transition={{ ...rise.transition, delay: i * 0.08 }}>
              <b className="stat-n"><Count to={s.n} /></b>
              <span className="stat-l">{s.l}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap split">
        <motion.div {...rise}>
          <h2 className="h2">About Arcadoff</h2>
          <p className="lead">Arcadoff is an indie studio making small, polished games that work anywhere. Every game is free and plays fully offline: on a flight, on the train, or with a weak signal.</p>
          <p className="lead">Sports, fighting, strategy and puzzles, drawn and tuned for touch screens.</p>
        </motion.div>
        <motion.div className="about-art" {...rise} transition={{ ...rise.transition, delay: 0.15 }}>
          <div className="ring" aria-hidden="true"><i /></div>
        </motion.div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <motion.div className="cta-box" {...rise}>
          <h2 className="h2">Contact</h2>
          <div className="cta-row">
            <a href={`mailto:${EMAIL}`} className="btn btn-primary">{EMAIL}</a>
            <a href={YOUTUBE} target="_blank" rel="noopener" className="btn btn-ghost">YouTube channel</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
