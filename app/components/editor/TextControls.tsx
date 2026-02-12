'use client';

import { useMemeStore } from '@/hooks/useMemeStore';

export const TextControls = () => {
  const topText = useMemeStore((state) => state.topText);
  const bottomText = useMemeStore((state) => state.bottomText);
  const setTopText = useMemeStore((state) => state.setTopText);
  const setBottomText = useMemeStore((state) => state.setBottomText);

  return (
    <section className="space-y-3 rounded-2xl bg-card p-4">
      <h2 className="text-lg font-semibold">Text</h2>
      <label className="flex flex-col gap-2 text-sm">
        <span className="font-semibold">Top text</span>
        <input
          type="text"
          value={topText}
          onChange={(event) => setTopText(event.currentTarget.value)}
          className="input-base"
          aria-label="Top meme text"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm">
        <span className="font-semibold">Bottom text</span>
        <input
          type="text"
          value={bottomText}
          onChange={(event) => setBottomText(event.currentTarget.value)}
          className="input-base"
          aria-label="Bottom meme text"
        />
      </label>
    </section>
  );
};
