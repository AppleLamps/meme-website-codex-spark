'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useMemeStore } from '@/hooks/useMemeStore';
import { Moon, Sun } from 'lucide-react';

export const Header = () => {
  const theme = useMemeStore((state) => state.theme);
  const setTheme = useMemeStore((state) => state.setTheme);

  useEffect(() => {
    const root = document.documentElement;
    const stored = window.localStorage.getItem('meme-theme');

    if (stored === 'light' || stored === 'dark') {
      setTheme(stored);
      root.setAttribute('data-theme', stored);
    } else {
      root.setAttribute('data-theme', theme);
    }
  }, [setTheme, theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    window.localStorage.setItem('meme-theme', nextTheme);
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-card px-4 py-3 sm:px-6 sm:py-4">
      <Link href="/" className="text-2xl font-black tracking-tight">
        Meme Forge
      </Link>
      <nav className="flex items-center gap-3">
        <Link
          href="/"
          className="rounded-xl px-3 py-2 transition hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Home
        </Link>
        <Link
          href="/editor"
          className="rounded-xl px-3 py-2 transition hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Editor
        </Link>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="rounded-xl p-2 transition hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
};
