interface ColorPickerProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export const ColorPicker = ({ id, label, value, onChange }: ColorPickerProps) => {
  return (
    <label htmlFor={id} className="flex flex-col gap-2 text-sm">
      <span className="font-semibold">{label}</span>
      <input
        id={id}
        type="color"
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="h-10 w-full cursor-pointer rounded-xl border border-[var(--border)] bg-transparent p-1"
      />
    </label>
  );
};
