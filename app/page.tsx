import Link from 'next/link';
import { motion } from 'framer-motion';

export default async function LandingPage(props: {
  params: Promise<Record<string, never>>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await props.searchParams;
  await props.params;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-[82vh] flex-col justify-center"
    >
      <div className="rounded-2xl bg-card p-8 shadow-2xl sm:p-12">
        <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[var(--accent)]">Meme Maker</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
          Turn ideas into punchy memes in real time.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--text-muted)]">
          Pick a template, tweak captions, style the text, and export your meme instantly as PNG.
          Everything runs fully static so it can be hosted on Vercel with zero server runtime.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/editor"
            className="inline-flex items-center justify-center rounded-2xl bg-[var(--accent)] px-6 py-3 font-semibold text-black transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Open Editor
          </Link>
          <Link
            href="/editor#templates"
            className="inline-flex items-center justify-center rounded-2xl border border-[var(--border)] px-6 py-3 transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Explore templates
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
