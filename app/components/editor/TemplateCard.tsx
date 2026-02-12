'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MemeTemplate } from '@/types/meme';

interface TemplateCardProps {
  template: MemeTemplate;
  active: boolean;
  onSelect: (id: string) => void;
}

export const TemplateCard = ({ template, active, onSelect }: TemplateCardProps) => {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(template.id)}
      className={`w-[180px] shrink-0 overflow-hidden rounded-2xl border text-left ${
        active ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/40' : 'border-[var(--border)]'
      } bg-card`}
      aria-label={`Select template ${template.name}`}
    >
      <Image
        src={template.src}
        alt={template.name}
        width={340}
        height={340}
        className="h-28 w-full object-cover"
      />
      <div className="p-3">
        <p className="text-sm font-semibold">{template.name}</p>
        <span className="mt-2 inline-flex rounded-xl bg-black/30 px-3 py-1 text-xs">Use</span>
      </div>
    </motion.button>
  );
};
