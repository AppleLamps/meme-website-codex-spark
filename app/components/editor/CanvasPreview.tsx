'use client';

import { memo, useEffect, useMemo, useRef } from 'react';
import { useCanvas } from '@/hooks/useCanvas';
import { useMemeStore } from '@/hooks/useMemeStore';
import { memeTemplates } from '@/lib/templates';
import { CANVAS_SIZE } from '@/lib/defaults';
import type { RefObject } from 'react';

interface CanvasPreviewProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
}

const CanvasPreview = ({ canvasRef }: CanvasPreviewProps) => {
  const templateId = useMemeStore((state) => state.templateId);
  const uploadedImageSrc = useMemeStore((state) => state.uploadedImageSrc);
  const topText = useMemeStore((state) => state.topText);
  const bottomText = useMemeStore((state) => state.bottomText);
  const style = useMemeStore((state) => state.style);

  const resolvedTemplate = useMemo(
    () => memeTemplates.find((entry) => entry.id === templateId) ?? memeTemplates[0],
    [templateId],
  );

  const { isReady } = useCanvas({
    imageSource: uploadedImageSrc ?? resolvedTemplate.src,
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    topText,
    bottomText,
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    textColor: style.textColor,
    strokeColor: style.strokeColor,
    strokeWidth: style.strokeWidth,
    shadow: style.shadow,
    canvasRef,
  });

  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) {
      return;
    }

    const updateSize = () => {
      const containerWidth = frame.clientWidth;
      const nextSize = Math.min(containerWidth, CANVAS_SIZE);
      frame.style.setProperty('--preview-size', `${nextSize}px`);
    };

    updateSize();
    const listener = () => updateSize();
    window.addEventListener('resize', listener);
    return () => window.removeEventListener('resize', listener);
  }, []);

  return (
    <section className="canvas-wrap order-1 lg:order-2 lg:sticky lg:top-6 lg:space-y-3 rounded-2xl bg-card p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Canvas Preview</h2>
        <span className="text-xs text-[var(--text-muted)]">{isReady ? 'Ready' : 'Loading'}</span>
      </div>
      <div ref={frameRef} className="mx-auto w-full">
        <div
          className="relative mx-auto overflow-hidden rounded-2xl"
          style={{ width: 'var(--preview-size, 560px)', height: 'var(--preview-size, 560px)' }}
        >
          <canvas ref={canvasRef} className="h-full w-full bg-black" />
        </div>
      </div>
    </section>
  );
};

export const MemoizedCanvasPreview = memo(CanvasPreview);
