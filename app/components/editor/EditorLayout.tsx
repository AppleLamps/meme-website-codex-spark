'use client';

import { memo, useRef, useState } from 'react';
import { Copy, Download } from 'lucide-react';
import { memeTemplates } from '@/lib/templates';
import { TemplateGrid } from '@/components/editor/TemplateGrid';
import { ImageUploader } from '@/components/editor/ImageUploader';
import { TextControls } from '@/components/editor/TextControls';
import { StylePanel } from '@/components/editor/StylePanel';
import { MemoizedCanvasPreview } from '@/components/editor/CanvasPreview';
import { ExportBar } from '@/components/editor/ExportBar';
import { Toast } from '@/components/ui/Toast';
import { Button } from '@/components/ui/Button';
import { useExport } from '@/hooks/useExport';
import { useMemeStore } from '@/hooks/useMemeStore';

const EditorLayoutComponent = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const selectedTemplateId = useMemeStore((state) => state.templateId);
  const setTemplateId = useMemeStore((state) => state.setTemplateId);
  const setUploadedImage = useMemeStore((state) => state.setUploadedImage);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { downloadPng, copyToClipboard } = useExport({
    canvasRef,
    onFeedback: (message) => {
      setToastMessage(message);
      window.setTimeout(() => setToastMessage(null), 1800);
    },
  });

  return (
    <div className="pb-24">
      <div className="mb-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_470px]">
        <div className="order-2 space-y-4 lg:order-1">
          <h1 className="text-3xl font-black">Meme Editor</h1>
          <p className="max-w-xl text-[var(--text-muted)]">
            Use any built-in template or upload your own image, then tune style details for
            publication-ready results.
          </p>
          <TemplateGrid
            templates={memeTemplates}
            selectedId={selectedTemplateId}
            onTemplateSelect={(templateId) => {
              setUploadedImage(null);
              setTemplateId(templateId);
            }}
          />
          <ImageUploader />
          <TextControls />
          <StylePanel />
          <div className="flex flex-wrap gap-3 lg:hidden">
            <Button
              type="button"
              className="max-w-full"
              onClick={() => void downloadPng()}
              aria-label="Download PNG"
            >
              <Download size={16} />
              Download PNG
            </Button>
            <Button
              type="button"
              className="max-w-full"
              variant="ghost"
              onClick={() => void copyToClipboard()}
              aria-label="Copy to clipboard"
            >
              <Copy size={16} />
              Copy to Clipboard
            </Button>
          </div>
        </div>
        <MemoizedCanvasPreview canvasRef={canvasRef} />
      </div>
      <ExportBar onDownload={() => void downloadPng()} onCopy={() => void copyToClipboard()} />
      <Toast message={toastMessage} />
    </div>
  );
};

export const EditorLayout = memo(EditorLayoutComponent);
