'use client';
import { motion } from 'motion/react';

const N = 8;
export default function Wipe() {
  return (
    <div className="wipe" aria-hidden="true">
      {Array.from({ length: N }).map((_, i) => (
        <motion.i key={i} initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.5, delay: i * 0.04, ease: [0.7, 0, 0.2, 1] }} style={{ originY: i % 2 ? 0 : 1 }} />
      ))}
    </div>
  );
}
