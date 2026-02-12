'use client';

import { AnimatePresence, motion } from 'framer-motion';

interface ToastProps {
  message: string | null;
}

export const Toast = ({ message }: ToastProps) => {
  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
          aria-live="polite"
        >
          <div className="rounded-xl bg-[#111] px-4 py-3 text-sm text-white shadow-2xl ring-1 ring-[var(--accent)]/40">
            {message}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
