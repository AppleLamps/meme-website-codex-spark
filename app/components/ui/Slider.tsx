'use client';

interface SliderProps {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

export const Slider = ({ id, label, min, max, step, value, onChange }: SliderProps) => {
  return (
    <label className="flex flex-col gap-2 text-sm" htmlFor={id}>
      <span className="font-semibold">{label}</span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.currentTarget.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded bg-[var(--border)] accent-[var(--accent)]"
      />
      <span className="text-xs text-[var(--text-muted)]">{value}</span>
    </label>
  );
};
