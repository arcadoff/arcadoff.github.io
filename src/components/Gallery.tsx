'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import type { Game } from '@/data/games';

export default function Gallery({ g }: { g: Game }) {
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const n = g.shots.length;
  const go = useCallback((d: number) => { setDir(d); setOpen((v) => (v === null ? v : (v + d + n) % n)); }, [n]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open, go]);
  if (!n) return null;
  const s = open !== null ? g.shots[open] : null;
  return (
    <>
      <ul className="gal">
        {g.shots.map((x, i) => (
          <motion.li key={x.file} className={x.h > x.w ? 'gal-p' : 'gal-l'} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ delay: (i % 4) * 0.06 }}>
            <motion.button className="gal-btn" onClick={() => { setDir(1); setOpen(i); }} whileHover={{ y: -6, scale: 1.02 }} whileTap={{ scale: 0.97 }} aria-label={`${g.name} screenshot ${i + 1}`}>
              <img src={`/games/${g.slug}/${x.file}`} alt={`${g.name} screenshot ${i + 1}`} width={x.w} height={x.h} loading="lazy" />
            </motion.button>
          </motion.li>
        ))}
      </ul>
      {mounted && createPortal(<AnimatePresence>
        {s && open !== null && (
          <motion.div className="lb" role="dialog" aria-modal="true" aria-label={`${g.name} screenshots`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <button ref={closeRef} className="lb-x" aria-label="Close" onClick={(e) => { e.stopPropagation(); setOpen(null); }}><span /></button>
            <button className="lb-nav lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}><span /></button>
            <button className="lb-nav lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}><span /></button>
            <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.img key={s.file} custom={dir} src={`/games/${g.slug}/${s.file}`} alt={`${g.name} screenshot ${open + 1}`} width={s.w} height={s.h} className="lb-img"
                  variants={{ in: (d: number) => ({ opacity: 0, x: 80 * d, scale: 0.94 }), mid: { opacity: 1, x: 0, scale: 1 }, out: (d: number) => ({ opacity: 0, x: -80 * d, scale: 0.94 }) }}
                  initial="in" animate="mid" exit="out" transition={{ duration: 0.3 }}
                  drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
                  onDragEnd={(_, i) => { if (i.offset.x < -60) go(1); else if (i.offset.x > 60) go(-1); }} />
              </AnimatePresence>
            </div>
            <span className="lb-count">{open + 1} / {n}</span>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </>
  );
}
