'use client';

import { RefObject } from 'react';

interface ExportActions {
  downloadPng: () => Promise<void>;
  copyToClipboard: () => Promise<void>;
}

interface UseExportOptions {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  filename?: string;
  onFeedback?: (message: string) => void;
}

const toBlobSafe = (canvas: HTMLCanvasElement): Promise<Blob> =>
  new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Unable to encode canvas.'));
      }
    }, 'image/png', 1);
  });

export const useExport = ({
  canvasRef,
  filename = 'meme.png',
  onFeedback,
}: UseExportOptions): ExportActions => {
  const downloadPng = async () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      onFeedback?.('Canvas is not ready yet.');
      return;
    }

    try {
      const blob = await toBlobSafe(canvas);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      onFeedback?.('PNG downloaded successfully.');
    } catch {
      onFeedback?.('Could not generate PNG.');
    }
  };

  const copyToClipboard = async () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      onFeedback?.('Canvas is not ready yet.');
      return;
    }

    const hasClipboardWrite =
      'clipboard' in navigator &&
      typeof navigator.clipboard?.write === 'function' &&
      typeof (globalThis as { ClipboardItem?: typeof ClipboardItem }).ClipboardItem !== 'undefined';

    try {
      const blob = await toBlobSafe(canvas);

      if (hasClipboardWrite) {
        const item = new (globalThis as { ClipboardItem: typeof ClipboardItem }).ClipboardItem({
          'image/png': blob,
        });
        await navigator.clipboard.write([item]);
        onFeedback?.('Image copied to clipboard.');
        return;
      }

      const fallback = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not create clipboard fallback.'));
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });

      await navigator.clipboard.writeText(fallback);
      onFeedback?.('Fallback copy: data URL saved to clipboard.');
    } catch {
      onFeedback?.('Clipboard copy blocked by browser.');
    }
  };

  return {
    downloadPng,
    copyToClipboard,
  };
};
