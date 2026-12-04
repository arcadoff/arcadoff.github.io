'use client';
import { motion } from 'motion/react';
import Wipe from '@/components/Wipe';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Wipe />
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.15 }}>{children}</motion.div>
    </>
  );
}
