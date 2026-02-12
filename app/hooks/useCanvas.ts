'use client';

import {
  MutableRefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useImageLoader } from '@/hooks/useImageLoader';

interface UseCanvasParams {
  imageSource: string;
  width?: number;
  height?: number;
  topText: string;
  bottomText: string;
  fontFamily: string;
  fontSize: number;
  textColor: string;
  strokeColor: string;
  strokeWidth: number;
  shadow: boolean;
  canvasRef?: MutableRefObject<HTMLCanvasElement | null>;
}

const normalizeText = (text: string): string => text.trim();

const wrapText = (
  context: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] => {
  const normalized = normalizeText(text);
  if (!normalized.length) {
    return [];
  }

  const lines = normalized.split('\n');
  const output: string[] = [];

  for (const line of lines) {
    const words = line.trim().split(/\s+/);

    if (words.length === 1 && words[0] === '') {
      output.push('');
      continue;
    }

    let current = '';
    for (const word of words) {
      const candidate = current.length === 0 ? word : `${current} ${word}`;
      const candidateWidth = context.measureText(candidate).width;

      if (candidateWidth <= maxWidth) {
        current = candidate;
      } else if (current.length === 0) {
        output.push(word);
      } else {
        output.push(current);
        current = word;
      }
    }

    if (current.length > 0) {
      output.push(current);
    }
  }

  return output;
};

export const useCanvas = ({
  imageSource,
  width = 1080,
  height = 1080,
  topText,
  bottomText,
  fontFamily,
  fontSize,
  textColor,
  strokeColor,
  strokeWidth,
  shadow,
  canvasRef,
}: UseCanvasParams) => {
  const internalCanvasRef = useRef<HTMLCanvasElement>(null);
  const targetCanvasRef = canvasRef ?? internalCanvasRef;

  const { loadImage } = useImageLoader();
  const renderTimer = useRef<number | null>(null);
  const [isReady, setIsReady] = useState(false);

  const drawTextBlock = (
    context: CanvasRenderingContext2D,
    text: string,
    logicalWidth: number,
    logicalHeight: number,
    alignBottom: boolean,
  ) => {
    const lines = wrapText(context, text, logicalWidth - 64);
    if (lines.length === 0) {
      return;
    }

    const lineHeight = fontSize * 1.12;
    const blockHeight = lines.length * lineHeight;

    const startY = alignBottom
      ? logicalHeight - 32 - blockHeight + lineHeight / 2
      : 32 + lineHeight / 2;

    if (shadow) {
      context.shadowColor = 'rgba(0, 0, 0, 0.45)';
      context.shadowBlur = 8;
      context.shadowOffsetX = 2;
      context.shadowOffsetY = 2;
    } else {
      context.shadowBlur = 0;
      context.shadowOffsetX = 0;
      context.shadowOffsetY = 0;
    }

    for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
      const line = lines[lineIndex];
      const y = startY + lineIndex * lineHeight;

      if (strokeWidth > 0) {
        context.lineWidth = strokeWidth;
        context.strokeText(line, logicalWidth / 2, y);
      }
      context.fillText(line, logicalWidth / 2, y);
    }
  };

  const renderCanvas = useCallback(async () => {
    const canvas = targetCanvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }

    const image = await loadImage(imageSource);

    const logicalWidth = width;
    const logicalHeight = height;
    const pixelScale = 2;

    canvas.width = logicalWidth * pixelScale;
    canvas.height = logicalHeight * pixelScale;
    canvas.style.width = `${logicalWidth}px`;
    canvas.style.height = `${logicalHeight}px`;

    context.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
    context.clearRect(0, 0, logicalWidth, logicalHeight);

    const scale = Math.max(logicalWidth / image.width, logicalHeight / image.height);
    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;
    const x = (logicalWidth - drawWidth) / 2;
    const y = (logicalHeight - drawHeight) / 2;

    context.drawImage(image, x, y, drawWidth, drawHeight);

    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = textColor;
    context.strokeStyle = strokeColor;
    context.font = `bold ${fontSize}px ${fontFamily}`;
    context.lineJoin = 'round';

    drawTextBlock(context, topText, logicalWidth, logicalHeight, false);
    drawTextBlock(context, bottomText, logicalWidth, logicalHeight, true);

    setIsReady(true);
  }, [
    targetCanvasRef,
    imageSource,
    width,
    height,
    loadImage,
    topText,
    bottomText,
    fontFamily,
    fontSize,
    textColor,
    strokeColor,
    strokeWidth,
    shadow,
  ]);

  const debouncedRender = useCallback(() => {
    if (renderTimer.current !== null) {
      window.clearTimeout(renderTimer.current);
    }

    renderTimer.current = window.setTimeout(() => {
      void renderCanvas();
    }, 150);
  }, [renderCanvas]);

  useEffect(() => {
    debouncedRender();
    return () => {
      if (renderTimer.current !== null) {
        window.clearTimeout(renderTimer.current);
      }
    };
  }, [debouncedRender, topText, bottomText]);

  useEffect(() => {
    void renderCanvas();
  }, [renderCanvas]);

  return {
    canvasRef: targetCanvasRef,
    isReady,
    renderCanvas,
    debouncedRender,
  };
};
