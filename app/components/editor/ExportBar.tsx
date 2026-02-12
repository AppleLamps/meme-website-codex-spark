'use client';

import { Download, ClipboardPaste } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ExportBarProps {
  onDownload: () => Promise<void>;
  onCopy: () => Promise<void>;
}

export const ExportBar = ({ onDownload, onCopy }: ExportBarProps) => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[rgba(10,10,10,0.9)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-3 px-4 py-3 md:justify-end">
        <Button type="button" onClick={() => void onDownload()}>
          <Download size={16} />
          Download PNG
        </Button>
        <Button type="button" variant="ghost" onClick={() => void onCopy()}>
          <ClipboardPaste size={16} />
          Copy to Clipboard
        </Button>
      </div>
    </div>
  );
};
