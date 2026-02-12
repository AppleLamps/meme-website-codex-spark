'use client';

import { fontOptions } from '@/lib/fonts';
import { useMemeStore } from '@/hooks/useMemeStore';
import { ColorPicker } from '@/components/ui/ColorPicker';
import { Select } from '@/components/ui/Select';
import { Slider } from '@/components/ui/Slider';
import { ToggleLeft, ToggleRight } from 'lucide-react';

export const StylePanel = () => {
  const style = useMemeStore((state) => state.style);
  const setStyle = useMemeStore((state) => state.setStyle);

  const shadowEnabled = style.shadow;

  return (
    <section className="space-y-3 rounded-2xl bg-card p-4">
      <details className="group" open>
        <summary className="cursor-pointer text-lg font-semibold">Style panel</summary>
        <div className="mt-4 space-y-4">
          <Select
            id="font-family"
            label="Font"
            value={style.fontFamily}
            onChange={(value) => setStyle('fontFamily', value)}
            options={fontOptions}
          />
          <Slider
            id="font-size"
            label="Font size"
            min={24}
            max={140}
            step={1}
            value={style.fontSize}
            onChange={(value) => setStyle('fontSize', value)}
          />
          <ColorPicker
            id="text-color"
            label="Text color"
            value={style.textColor}
            onChange={(value) => setStyle('textColor', value)}
          />
          <ColorPicker
            id="stroke-color"
            label="Stroke color"
            value={style.strokeColor}
            onChange={(value) => setStyle('strokeColor', value)}
          />
          <Slider
            id="stroke-width"
            label="Stroke width"
            min={0}
            max={10}
            step={1}
            value={style.strokeWidth}
            onChange={(value) => setStyle('strokeWidth', value)}
          />
          <label className="flex items-center justify-between text-sm font-semibold">
            <span>Shadow</span>
            <button
              type="button"
              onClick={() => setStyle('shadow', !shadowEnabled)}
              aria-label="Toggle text shadow"
              className={`rounded-xl px-2 py-1 ${
                shadowEnabled ? 'bg-[var(--accent)] text-black' : 'border border-[var(--border)]'
              }`}
            >
              {shadowEnabled ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
            </button>
          </label>
        </div>
      </details>
    </section>
  );
};
