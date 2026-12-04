'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { games, YOUTUBE } from '@/data/games';
import { Wordmark } from './Logo';

const feat = games.filter((g) => g.hasFeature);

export default function Hero() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold) return;
    const t = setInterval(() => setI((v) => (v + 1) % feat.length), 3800);
    return () => clearInterval(t);
  }, [hold]);
  const g = feat[i];
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <motion.p className="kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>Free offline games</motion.p>
          <motion.h1 aria-label="Arcadoff" className="hero-h" initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ delay: 0.6, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
            <Wordmark />
          </motion.h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>Arcade, sports and strategy for your phone. No internet needed.</motion.p>
          <motion.div className="hero-cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
            <Link href="/#games" className="btn btn-primary">Play now</Link>
            <a href={YOUTUBE} target="_blank" rel="noopener" className="btn btn-ghost">Watch trailers</a>
          </motion.div>
        </div>
        <motion.div className="cab" initial={{ opacity: 0, x: 60, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ delay: 0.7, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
          <div className="cab-top"><span className="cab-led" /><span className="cab-name">{g.name}</span></div>
          <Link href={`/games/${g.slug}/`} className="screen" aria-label={g.name}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img key={g.slug} src={`/games/${g.slug}/feature.webp`} alt="" width={1024} height={500}
                initial={{ opacity: 0, scale: 1.12, filter: 'blur(6px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.55 }} />
            </AnimatePresence>
            <span className="scan" aria-hidden="true" />
          </Link>
          <div className="cab-dots" role="tablist" aria-label="Featured game">
            {feat.map((f, k) => (
              <button key={f.slug} role="tab" aria-selected={k === i} aria-label={f.name} className={`dot ${k === i ? 'on' : ''}`} onClick={() => setI(k)}><span /></button>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n} className="marquee-set">
              {games.map((x) => (<span key={x.slug} className="marquee-item"><img src={`/games/${x.slug}/icon.webp`} alt="" width={28} height={28} />{x.name}</span>))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
