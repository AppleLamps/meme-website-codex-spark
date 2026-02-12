'use client';

import { useCallback, useState, type DragEvent, type ReactNode } from 'react';

interface DragDropZoneProps {
  children: ReactNode;
  onDropFile: (file: File) => void;
}

export const DragDropZone = ({ children, onDropFile }: DragDropZoneProps) => {
  const [isOver, setOver] = useState(false);

  const handleDrag = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setOver(event.type === 'dragenter' || event.type === 'dragover');
  }, []);

  const handleDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setOver(false);
      const file = event.dataTransfer.files?.[0];
      if (file) {
        onDropFile(file);
      }
    },
    [onDropFile],
  );

  return (
    <div
      role="button"
      tabIndex={0}
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
        }
      }}
      className={`rounded-2xl border-2 border-dashed p-4 transition ${
        isOver ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--border)]'
      }`}
    >
      {children}
    </div>
  );
};
