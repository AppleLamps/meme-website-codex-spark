'use client';

import { motion } from 'framer-motion';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'danger';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, variant = 'primary', ...props }, ref) => {
    const variantClasses =
      variant === 'ghost'
        ? 'border border-[var(--border)] bg-transparent text-[var(--text)]'
        : variant === 'danger'
          ? 'bg-[#1a1a1a] text-white border border-red-500/35'
          : 'bg-[var(--accent)] text-black font-semibold';

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 py-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${variantClasses} ${className ?? ''}`}
        {...props}
      >
        {children}
      </motion.button>
    );
  },
);

Button.displayName = 'Button';
