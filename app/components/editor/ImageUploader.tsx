'use client';

import { useEffect, useRef, useState } from 'react';
import { useImageLoader } from '@/hooks/useImageLoader';
import { DragDropZone } from '@/components/ui/DragDropZone';
import { Button } from '@/components/ui/Button';
import { useMemeStore } from '@/hooks/useMemeStore';
import { Upload } from 'lucide-react';

export const ImageUploader = () => {
  const setUploadedImage = useMemeStore((state) => state.setUploadedImage);
  const setTemplateId = useMemeStore((state) => state.setTemplateId);
  const { loadFilePreview } = useImageLoader();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastObjectUrl, setLastObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (lastObjectUrl) {
        URL.revokeObjectURL(lastObjectUrl);
      }
    };
  }, [lastObjectUrl]);

  const handleFile = async (file: File) => {
    try {
      const nextSrc = await loadFilePreview(file);
      if (lastObjectUrl) {
        URL.revokeObjectURL(lastObjectUrl);
      }
      setLastObjectUrl(nextSrc);
      setUploadedImage(nextSrc);
      setTemplateId('');
      setError(null);
    } catch {
      setError('Upload failed. Please use a valid image file.');
    }
  };

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Upload image</h2>
      <DragDropZone onDropFile={handleFile}>
        <p className="text-sm text-[var(--text-muted)]">Drag and drop an image here, or choose a file.</p>
        <Button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-3"
          aria-label="Open image chooser"
        >
          <Upload size={16} />
          Choose image
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) {
              void handleFile(file);
            }
          }}
        />
      </DragDropZone>
      {error ? <p className="text-sm text-red-300">{error}</p> : null}
    </section>
  );
};
