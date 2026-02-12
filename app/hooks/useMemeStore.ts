'use client';

import { create } from 'zustand';
import { DEFAULT_TEMPLATE_ID, DEFAULT_TEXT_STYLE } from '@/lib/defaults';
import { MemeEditorState, MemeTextStyle, ThemeMode } from '@/types/meme';

interface MemeActions {
  setTemplateId: (templateId: string) => void;
  setUploadedImage: (uploadedImageSrc: string | null) => void;
  setTopText: (topText: string) => void;
  setBottomText: (bottomText: string) => void;
  setStyle: <K extends keyof MemeTextStyle>(key: K, value: MemeTextStyle[K]) => void;
  setTheme: (theme: ThemeMode) => void;
  reset: () => void;
}

interface MemeState extends MemeEditorState {
  theme: ThemeMode;
}

type MemeStore = MemeState & MemeActions;

export const useMemeStore = create<MemeStore>((set) => ({
  templateId: DEFAULT_TEMPLATE_ID,
  uploadedImageSrc: null,
  topText: 'TOP TEXT',
  bottomText: 'BOTTOM TEXT',
  style: { ...DEFAULT_TEXT_STYLE },
  theme: 'dark',
  setTemplateId: (templateId) => set({ templateId }),
  setUploadedImage: (uploadedImageSrc) => set({ uploadedImageSrc }),
  setTopText: (topText) => set({ topText }),
  setBottomText: (bottomText) => set({ bottomText }),
  setStyle: (key, value) =>
    set((state) => ({
      style: {
        ...state.style,
        [key]: value,
      },
    })),
  setTheme: (theme) => set({ theme }),
  reset: () =>
    set({
      templateId: DEFAULT_TEMPLATE_ID,
      uploadedImageSrc: null,
      topText: 'TOP TEXT',
      bottomText: 'BOTTOM TEXT',
      style: { ...DEFAULT_TEXT_STYLE },
    }),
}));
