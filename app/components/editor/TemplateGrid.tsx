'use client';

import { MemeTemplate } from '@/types/meme';
import { TemplateCard } from '@/components/editor/TemplateCard';

interface TemplateGridProps {
  templates: MemeTemplate[];
  selectedId: string;
  onTemplateSelect: (id: string) => void;
}

export const TemplateGrid = ({ templates, selectedId, onTemplateSelect }: TemplateGridProps) => {
  return (
    <section id="templates" className="space-y-3">
      <h2 className="text-lg font-semibold">Template library</h2>
      <div className="scrollbar-thin flex gap-3 overflow-x-auto rounded-2xl p-2">
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            active={template.id === selectedId}
            onSelect={onTemplateSelect}
          />
        ))}
      </div>
    </section>
  );
};
