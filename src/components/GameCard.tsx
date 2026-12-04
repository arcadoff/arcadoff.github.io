'use client';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import type { Game } from '@/data/games';

export default function GameCard({ g, i }: { g: Game; i: number }) {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 220, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 220, damping: 20 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const fg = g.hasFeature ? `/games/${g.slug}/feature.webp` : null;
  return (
    <motion.li
      layout
      className="card-wrap"
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <motion.div
        className="card-tilt"
        style={{ rotateX: rx, rotateY: ry, ['--accent' as string]: g.accent }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}
        whileTap={{ scale: 0.98 }}
      >
        <Link href={`/games/${g.slug}/`} className="card" aria-label={`${g.name}${g.live ? '' : ', coming soon'}`}>
          <motion.span className="card-glow" style={{ left: gx, top: gy }} aria-hidden="true" />
          <span className="card-art">
            {fg ? <img src={fg} alt="" loading="lazy" width={1024} height={500} /> : <span className="card-art-ph" />}
            <span className={`badge ${g.live ? 'badge-live' : 'badge-soon'}`}>{g.live ? 'On Google Play' : 'Coming soon'}</span>
          </span>
          <span className="card-body">
            <img className="card-icon" src={`/games/${g.slug}/icon.webp`} alt="" width={64} height={64} loading="lazy" />
            <span className="card-txt">
              <span className="card-title">{g.name}</span>
              <span className="card-genre">{g.genre}</span>
            </span>
          </span>
        </Link>
      </motion.div>
    </motion.li>
  );
}
