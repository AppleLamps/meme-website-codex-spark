'use client';

export const useImageLoader = () => {
  const loadImage = (source: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';

      image.onload = () => {
        resolve(image);
      };

      image.onerror = () => {
        reject(new Error('Failed to load image source.'));
      };

      image.src = source;
    });

  const loadFilePreview = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      if (!file.type.startsWith('image/')) {
        reject(new Error('Unsupported file type.'));
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      resolve(objectUrl);
    });

  return {
    loadImage,
    loadFilePreview,
  };
};
